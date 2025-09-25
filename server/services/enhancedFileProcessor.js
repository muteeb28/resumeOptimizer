import fs from 'fs';
import mammoth from 'mammoth';
import { createRequire } from 'module';

// Use createRequire to import CommonJS module in ESM
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

/**
 * Enhanced file processor that preserves original page count and structure
 */

/**
 * Extract text content from uploaded resume files with enhanced page tracking
 * @param {string} filePath - Path to the uploaded file
 * @param {string} mimeType - MIME type of the file
 * @returns {Promise<{text: string, pageCount: number, structure: object}>} Extracted content with metadata
 */
export async function extractTextFromFileWithStructure(filePath, mimeType) {
  try {
    console.log(`📄 [Enhanced] Processing file: ${filePath} (${mimeType})`);
    const fileBuffer = fs.readFileSync(filePath);
    console.log(`📁 [Enhanced] File size: ${fileBuffer.length} bytes`);
    
    // Auto-detect if it's actually plain text despite the MIME type
    const isPlainText = isTextFile(fileBuffer);
    if (isPlainText && mimeType === 'application/pdf') {
      console.log('⚠️ [Enhanced] File appears to be plain text despite PDF MIME type');
      return {
        text: fileBuffer.toString('utf8'),
        pageCount: 1,
        structure: { format: 'plain_text', preserveOriginalLayout: true }
      };
    }
    
    switch (mimeType) {
      case 'application/pdf':
        try {
          return await extractTextFromPDFWithStructure(fileBuffer);
        } catch (pdfError) {
          console.warn('PDF parsing failed, trying alternative approach:', pdfError.message);
          // Fallback: check if it's actually text content misidentified as PDF
          if (isPlainText) {
            console.log('🔄 [Enhanced] PDF parsing failed, but content appears to be text. Using as plain text.');
            return {
              text: fileBuffer.toString('utf8'),
              pageCount: 1,
              structure: { format: 'plain_text_fallback', preserveOriginalLayout: true }
            };
          }
          // Re-throw the original error
          throw pdfError;
        }
      
      case 'application/msword':
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        return await extractTextFromWordWithStructure(fileBuffer);
      
      case 'text/plain':
        return {
          text: fileBuffer.toString('utf8'),
          pageCount: 1,
          structure: { format: 'plain_text', preserveOriginalLayout: true }
        };
      
      default:
        // Try to detect if it's actually text
        if (isPlainText) {
          console.log(`🔄 [Enhanced] Treating ${mimeType} as plain text`);
          return {
            text: fileBuffer.toString('utf8'),
            pageCount: 1,
            structure: { format: 'unknown_text', preserveOriginalLayout: true }
          };
        }
        throw new Error(`Unsupported file type: ${mimeType}`);
    }
  } catch (error) {
    console.error('File processing error:', error);
    throw new Error(`Failed to extract text from file: ${error.message}`);
  }
}

/**
 * Check if a buffer contains plain text
 * @param {Buffer} buffer - File buffer
 * @returns {boolean} True if it appears to be plain text
 */
function isTextFile(buffer) {
  // Check first 512 bytes for binary content
  const sample = buffer.slice(0, Math.min(512, buffer.length));
  
  // Count printable ASCII characters
  let printableCount = 0;
  for (let i = 0; i < sample.length; i++) {
    const byte = sample[i];
    // Printable ASCII (32-126) + common whitespace (9,10,13)
    if ((byte >= 32 && byte <= 126) || byte === 9 || byte === 10 || byte === 13) {
      printableCount++;
    }
  }
  
  // If >80% of bytes are printable, consider it text
  const ratio = printableCount / sample.length;
  return ratio > 0.8;
}

/**
 * Enhanced PDF text extraction with structure preservation
 * @param {Buffer} buffer - File buffer
 * @returns {Promise<{text: string, pageCount: number, structure: object}>} Extracted content with metadata
 */
async function extractTextFromPDFWithStructure(buffer) {
  try {
    console.log('🔍 [Enhanced] Starting PDF parsing with structure preservation...');
    
    // Import pdfjs-dist for Node.js environment
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.js');
    
    // Disable worker for Node.js environment
    pdfjsLib.GlobalWorkerOptions.workerSrc = null;
    
    // Configure for Node.js environment (no canvas required)
    const pdf = await pdfjsLib.getDocument({
      data: buffer,
      useSystemFonts: true,
      disableFontFace: true,
      verbosity: 0 // Suppress warnings
    }).promise;
    
    const originalPageCount = pdf.numPages;
    let fullText = '';
    const pageStructures = [];
    let totalTextItems = 0;
    
    console.log(`📄 [Enhanced] Processing PDF with ${originalPageCount} pages (ORIGINAL COUNT PRESERVED)`);
    
    for (let pageNum = 1; pageNum <= originalPageCount; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageTextItems = textContent.items.length;
      totalTextItems += pageTextItems;
      
      console.log(`📝 [Enhanced] Page ${pageNum}: ${pageTextItems} text items`);
      
      // Enhanced text extraction with structure preservation
      const lines = new Map();
      const pageStructure = {
        pageNumber: pageNum,
        textItems: pageTextItems,
        hasContent: pageTextItems > 0
      };
      
      // Group text items by Y coordinate (line detection)
      textContent.items.forEach(item => {
        const y = Math.round(item.transform[5]); // Y coordinate
        if (!lines.has(y)) {
          lines.set(y, []);
        }
        lines.get(y).push({
          text: item.str,
          x: item.transform[4] // X coordinate for sorting
        });
      });
      
      // Sort lines by Y coordinate (top to bottom)
      const sortedYCoords = Array.from(lines.keys()).sort((a, b) => b - a);
      
      let pageText = '';
      // Process each line with proper spacing
      sortedYCoords.forEach(y => {
        const lineItems = lines.get(y);
        // Sort items in line by X coordinate (left to right)
        lineItems.sort((a, b) => a.x - b.x);
        
        // Join text items in the line with appropriate spacing
        const lineText = lineItems
          .map(item => item.text)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        
        if (lineText) {
          pageText += lineText + '\n';
        }
      });
      
      pageStructure.contentLength = pageText.length;
      pageStructures.push(pageStructure);
      
      // Add page content to full text
      fullText += pageText;
      
      // Add page break indicator for multi-page resumes (but preserve original structure)
      if (pageNum < originalPageCount) {
        fullText += '\n--- PAGE BREAK ---\n\n';
      }
    }
    
    const result = fullText.trim();
    console.log(`📊 [Enhanced] Extraction complete:`);
    console.log(`   - Original pages: ${originalPageCount} (PRESERVED)`);
    console.log(`   - Total text items: ${totalTextItems}`);
    console.log(`   - Total characters: ${result.length}`);
    console.log(`   - Page content distribution: ${pageStructures.map(p => `P${p.pageNumber}:${p.contentLength}chars`).join(', ')}`);
    
    if (!result || result.length === 0) {
      throw new Error('No readable text found in PDF. The PDF might be image-based or corrupted.');
    }
    
    const structure = {
      format: 'pdf',
      originalPageCount: originalPageCount,
      pageStructures: pageStructures,
      preserveOriginalLayout: true,
      contentDistribution: pageStructures.map(p => ({
        page: p.pageNumber,
        textItems: p.textItems,
        contentLength: p.contentLength,
        isEmpty: !p.hasContent
      })),
      isMultiPage: originalPageCount > 1
    };
    
    return {
      text: result,
      pageCount: originalPageCount, // Always preserve original page count
      structure: structure
    };
  } catch (error) {
    console.error('❌ [Enhanced] PDF parsing error:', error.message);
    throw error;
  }
}

/**
 * Enhanced Word document extraction with structure preservation
 * @param {Buffer} buffer - File buffer
 * @returns {Promise<{text: string, pageCount: number, structure: object}>} Extracted content with metadata
 */
async function extractTextFromWordWithStructure(buffer) {
  try {
    console.log('📄 [Enhanced] Processing Word document with structure preservation...');
    
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value;
    
    // Estimate page count for Word documents based on content
    const estimatedPages = estimateWordDocumentPages(text);
    
    console.log(`📊 [Enhanced] Word document processed:`);
    console.log(`   - Estimated pages: ${estimatedPages}`);
    console.log(`   - Characters: ${text.length}`);
    
    const structure = {
      format: 'word',
      estimatedPageCount: estimatedPages,
      preserveOriginalLayout: true,
      contentLength: text.length,
      lineCount: text.split('\n').filter(line => line.trim().length > 0).length
    };
    
    return {
      text: text,
      pageCount: estimatedPages,
      structure: structure
    };
  } catch (error) {
    console.error('Word document parsing error:', error);
    throw new Error('Failed to parse Word document. Please ensure the document contains readable text.');
  }
}

/**
 * Estimate page count for Word documents
 * @param {string} text - Document text
 * @returns {number} Estimated page count
 */
function estimateWordDocumentPages(text) {
  const textLength = text.length;
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  
  // Word documents roughly 500 words per page, ~3000 characters per page
  let pageEstimate = Math.max(1, Math.ceil(textLength / 3000));
  
  // Adjust based on line count (roughly 50 lines per page)
  const lineBasedEstimate = Math.max(1, Math.ceil(lines.length / 50));
  
  // Take the more conservative (higher) estimate
  return Math.max(pageEstimate, lineBasedEstimate);
}

/**
 * Enhanced text cleaning that preserves structure
 * @param {string} text - Raw extracted text
 * @param {object} structure - Structure metadata
 * @returns {string} Cleaned text with structure preserved
 */
export function cleanExtractedTextWithStructure(text, structure = {}) {
  if (!text) return '';

  console.log(`🧹 [Enhanced] Cleaning text with structure preservation...`);
  console.log(`   - Input length: ${text.length} characters`);
  console.log(`   - Structure format: ${structure.format || 'unknown'}`);
  console.log(`   - Original pages: ${structure.originalPageCount || structure.estimatedPageCount || 1}`);

  let cleaned = text
    // Remove special characters that might interfere with processing
    .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
    // Normalize line breaks
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Preserve page breaks but clean them up
    .replace(/\n--- PAGE BREAK ---\n\n/g, '\n\n=== PAGE BREAK ===\n\n')
    // Remove excessive consecutive line breaks (but preserve page structure)
    .replace(/\n{4,}/g, '\n\n\n')
    // Clean up excessive spaces within lines but preserve line structure
    .replace(/[ \t]+/g, ' ')
    // Remove trailing spaces from each line
    .replace(/[ \t]+$/gm, '')
    // Trim whitespace
    .trim();

  // Restore page breaks in a cleaner format
  cleaned = cleaned.replace(/\n\n=== PAGE BREAK ===\n\n/g, '\n\n--- PAGE BREAK ---\n\n');

  console.log(`✅ [Enhanced] Text cleaned:`);
  console.log(`   - Output length: ${cleaned.length} characters`);
  
  return cleaned;
}

/**
 * Validate extracted resume text with enhanced structure awareness
 * @param {string} text - Extracted text
 * @param {object} structure - Structure metadata
 * @returns {object} Enhanced validation result
 */
export function validateResumeTextWithStructure(text, structure = {}) {
  const cleanedText = cleanExtractedTextWithStructure(text, structure);
  
  const validation = {
    isValid: true,
    wordCount: 0,
    pageCount: structure.originalPageCount || structure.estimatedPageCount || 1,
    errors: [],
    warnings: [],
    structure: structure
  };

  console.log(`🔍 [Enhanced] Validating resume with ${validation.pageCount} pages...`);

  // Only fail if truly empty or no content
  if (!cleanedText || cleanedText.trim().length === 0) {
    validation.isValid = false;
    validation.errors.push('No readable text found in the document');
    return validation;
  }

  // Count words
  validation.wordCount = cleanedText.split(/\s+/).filter(word => word.length > 0).length;

  // Only block extremely short content (less than 10 words is clearly not a resume)
  if (validation.wordCount < 10) {
    validation.isValid = false;
    validation.errors.push('Content is too short to be a valid resume');
    return validation;
  }

  // Only block extremely long content (over 15,000 words is likely corrupted)
  if (validation.wordCount > 15000) {
    validation.isValid = false;
    validation.errors.push('Content is too long. Please upload a concise resume with less than 15,000 words.');
    return validation;
  }

  // Enhanced validation for multi-page resumes
  if (validation.pageCount > 1) {
    console.log(`📄 [Enhanced] Multi-page resume detected: ${validation.pageCount} pages`);
    validation.warnings.push(`Multi-page resume (${validation.pageCount} pages) - will preserve original structure`);
  }

  // Structure-aware warnings
  if (structure.format === 'pdf' && structure.contentDistribution) {
    const emptyPages = structure.contentDistribution.filter(p => p.isEmpty).length;
    if (emptyPages > 0) {
      validation.warnings.push(`${emptyPages} page(s) appear to have minimal content - consider reviewing file quality`);
    }
  }

  // Warn about short resumes but don't block them
  if (validation.wordCount < 100) {
    validation.warnings.push(`Resume appears short (${validation.wordCount} words). Consider adding more details for better optimization.`);
  }

  // Look for common resume indicators (more flexible patterns)
  const resumeIndicators = [
    /experience|work|job|position|role|employed|company/i,
    /education|degree|university|college|school|graduated/i,
    /skills|technical|programming|software|languages/i,
    /@|email|phone|contact|linkedin|github/i,
    /project|portfolio|achievement|award|certification/i
  ];

  const foundIndicators = resumeIndicators.filter(pattern => pattern.test(cleanedText)).length;
  
  // Warn but don't block if we don't find typical resume sections
  if (foundIndicators < 2) {
    validation.warnings.push('Resume may benefit from adding standard sections (experience, education, skills, contact info).');
  }

  // Log validation results
  console.log(`✅ [Enhanced] Validation complete:`);
  console.log(`   - Valid: ${validation.isValid}`);
  console.log(`   - Word count: ${validation.wordCount}`);
  console.log(`   - Page count: ${validation.pageCount} (preserved)`);
  console.log(`   - Warnings: ${validation.warnings.length}`);
  
  return validation;
}

// Legacy compatibility functions
export async function extractTextFromFile(filePath, mimeType) {
  const result = await extractTextFromFileWithStructure(filePath, mimeType);
  return result.text;
}

export function cleanExtractedText(text) {
  return cleanExtractedTextWithStructure(text);
}

export function validateResumeText(text) {
  const result = validateResumeTextWithStructure(text);
  return {
    isValid: result.isValid,
    wordCount: result.wordCount,
    errors: result.errors,
    warnings: result.warnings
  };
}