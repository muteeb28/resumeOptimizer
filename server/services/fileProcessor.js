import fs from 'fs';
import mammoth from 'mammoth';
import { createRequire } from 'module';

// Use createRequire to import CommonJS module in ESM
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

/**
 * Extract text content from uploaded resume files
 * @param {string} filePath - Path to the uploaded file
 * @param {string} mimeType - MIME type of the file
 * @returns {Promise<string>} Extracted text content
 */
export async function extractTextFromFile(filePath, mimeType) {
  try {
    console.log(`🔍 Processing file: ${filePath} (${mimeType})`);
    const fileBuffer = fs.readFileSync(filePath);
    console.log(`📁 File size: ${fileBuffer.length} bytes`);
    
    // Auto-detect if it's actually plain text despite the MIME type
    const isPlainText = isTextFile(fileBuffer);
    if (isPlainText && mimeType === 'application/pdf') {
      console.log('⚠️ File appears to be plain text despite PDF MIME type');
      return fileBuffer.toString('utf8');
    }
    
    switch (mimeType) {
      case 'application/pdf':
        try {
          return await extractTextFromPDF(fileBuffer);
        } catch (pdfError) {
          console.warn('PDF parsing failed, trying alternative approach:', pdfError.message);
          // Fallback: check if it's actually text content misidentified as PDF
          if (isPlainText) {
            console.log('🔄 PDF parsing failed, but content appears to be text. Using as plain text.');
            return fileBuffer.toString('utf8');
          }
          // Re-throw the original error
          throw pdfError;
        }
      
      case 'application/msword':
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        return await extractTextFromWord(fileBuffer);
      
      case 'text/plain':
        return fileBuffer.toString('utf8');
      
      default:
        // Try to detect if it's actually text
        if (isPlainText) {
          console.log(`🔄 Treating ${mimeType} as plain text`);
          return fileBuffer.toString('utf8');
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
 * Extract text from PDF files using pdfjs-dist
 * @param {Buffer} buffer - File buffer
 * @returns {Promise<string>} Extracted text
 */
async function extractTextFromPDF(buffer) {
  try {
    console.log('🔍 Starting PDF parsing...');
    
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
    
    let fullText = '';
    console.log(`📄 Processing PDF with ${pdf.numPages} pages`);
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map(item => item.str)
        .join(' ');
      
      if (pageText.trim()) {
        fullText += pageText + '\n';
      }
    }
    
    const result = fullText.trim();
    console.log(`📝 Total extracted text: ${result.length} characters`);
    
    if (!result || result.length === 0) {
      throw new Error('No readable text found in PDF. The PDF might be image-based or corrupted.');
    }
    
    return result;
  } catch (error) {
    console.error('❌ PDF parsing error:', error.message);
    throw error;
  }
}

/**
 * Extract text from Word documents (.doc and .docx)
 * @param {Buffer} buffer - File buffer
 * @returns {Promise<string>} Extracted text
 */
async function extractTextFromWord(buffer) {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    console.error('Word document parsing error:', error);
    throw new Error('Failed to parse Word document. Please ensure the document contains readable text.');
  }
}

/**
 * Clean and normalize extracted text
 * @param {string} text - Raw extracted text
 * @returns {string} Cleaned text
 */
export function cleanExtractedText(text) {
  if (!text) return '';
  
  return text
    // Remove excessive whitespace
    .replace(/\s+/g, ' ')
    // Remove special characters that might interfere with processing
    .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
    // Normalize line breaks
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Remove multiple consecutive line breaks
    .replace(/\n{3,}/g, '\n\n')
    // Trim whitespace
    .trim();
}

/**
 * Validate extracted resume text
 * @param {string} text - Extracted text
 * @returns {Object} Validation result
 */
export function validateResumeText(text) {
  const cleanedText = cleanExtractedText(text);
  
  const validation = {
    isValid: true,
    wordCount: 0,
    errors: []
  };

  if (!cleanedText || cleanedText.length === 0) {
    validation.isValid = false;
    validation.errors.push('No readable text found in the document');
    return validation;
  }

  // Count words
  validation.wordCount = cleanedText.split(/\s+/).filter(word => word.length > 0).length;

  // Check minimum word count
  if (validation.wordCount < 5) {
    validation.isValid = false;
    validation.errors.push('Resume seems too short. Please upload a complete resume with at least 50 words.');
  }

  // Check maximum word count
  if (validation.wordCount > 5000) {
    validation.isValid = false;
    validation.errors.push('Resume seems too long. Please upload a concise resume with less than 5000 words.');
  }

  // Look for common resume sections
  const commonSections = [
    /experience?/i,
    /education?/i,
    /skills?/i,
    /contact/i,
    /email/i,
    /phone/i
  ];

  const foundSections = commonSections.filter(pattern => pattern.test(cleanedText)).length;
  
  if (foundSections < 2) {
    validation.errors.push('Resume may be incomplete. Consider adding more standard sections (experience, education, skills, contact info).');
  }

  return validation;
}

export async function exportTextFromPdfInRedableFormat(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return data.text;
}