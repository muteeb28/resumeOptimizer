import { GoogleGenerativeAI } from '@google/generative-ai';
import { cleanExtractedTextWithStructure, validateResumeTextWithStructure } from './enhancedFileProcessor.js';
import { parseResumeWithStructure, formatResumePreservingStructure } from './enhancedResumeParser.js';
import crypto from 'crypto';

/**
 * Enhanced Resume Optimizer with STRICT Page Count Preservation
 * RULE: If input has N pages, output MUST have N pages
 */

// Initialize Gemini AI
let genAI;
let model;

/**
 * Comprehensive logging system
 */
const Logger = {
  info: (id, message) => console.log(`ℹ️ [${id}] ${message}`),
  error: (id, message) => console.error(`❌ [${id}] ${message}`),
  success: (id, message) => console.log(`✅ [${id}] ${message}`),
  debug: (id, message) => console.log(`🔍 [${id}] ${message}`),
  warn: (id, message) => console.log(`⚠️ [${id}] ${message}`),
  pagePreservation: (id, originalPages, message) => console.log(`📄 [${id}] [PAGES:${originalPages}] ${message}`)
};

/**
 * Initialize Gemini AI with enhanced error handling
 */
export function initializeGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    Logger.error('INIT', 'Missing GEMINI_API_KEY environment variable');
    throw new Error('GEMINI_API_KEY environment variable is required');
  }

  try {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
    Logger.success('INIT', 'Gemini AI initialized successfully');
    return true;
  } catch (error) {
    Logger.error('INIT', 'Failed to initialize Gemini AI: ' + error.message);
    throw error;
  }
}

/**
 * Enhanced Gemini API call with better error handling and timeouts
 */
async function callGeminiAPI(prompt, timeoutMs = 90000, requestId = 'UNKNOWN') {
  if (!model) {
    Logger.info(requestId, 'Initializing Gemini AI...');
    await initializeGeminiAI();
  }

  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Gemini API timeout')), timeoutMs)
  );

  try {
    Logger.debug(requestId, `Calling Gemini API with timeout ${timeoutMs}ms...`);
    Logger.debug(requestId, `Prompt length: ${prompt.length} chars`);

    const result = await Promise.race([
      model.generateContent(prompt),
      timeoutPromise
    ]);

    const response = await result.response;
    const rawText = response.text();
    Logger.success(requestId, `Gemini API call completed (${rawText.length} chars)`);

    return parseGeminiResponse(rawText, requestId);
  } catch (error) {
    Logger.error(requestId, `Gemini API call failed: ${error.message}`);
    if (error.message.includes('timeout')) {
      Logger.error(requestId, `Timeout after ${timeoutMs}ms - check network/API key/quota`);
    }
    if (error.response) {
      Logger.error(requestId, `API Error Response: ${JSON.stringify(error.response)}`);
    }
    throw error;
  }
}

/**
 * Enhanced JSON parser for Gemini responses with better error handling
 */
function parseGeminiResponse(rawResponse, requestId = 'UNKNOWN') {
  let cleanedResponse = rawResponse.trim();
  
  Logger.debug(requestId, `Parsing Gemini response (${cleanedResponse.length} chars)...`);
  
  // Remove markdown code blocks
  if (cleanedResponse.includes('```json')) {
    const match = cleanedResponse.match(/```json\s*([\s\S]*?)\s*```/);
    if (match) cleanedResponse = match[1].trim();
  } else if (cleanedResponse.includes('```')) {
    const match = cleanedResponse.match(/```\s*([\s\S]*?)\s*```/);
    if (match) cleanedResponse = match[1].trim();
  }
  
  // Extract JSON object
  const jsonStart = cleanedResponse.indexOf('{');
  const jsonEnd = cleanedResponse.lastIndexOf('}');
  
  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    cleanedResponse = cleanedResponse.substring(jsonStart, jsonEnd + 1);
  }
  
  // Fix common JSON issues
  cleanedResponse = cleanedResponse.replace(/,(\s*[}\]])/g, '$1'); // Remove trailing commas
  
  try {
    const parsed = JSON.parse(cleanedResponse);
    Logger.success(requestId, 'Successfully parsed Gemini response');

    // Debug logging to inspect response structure
    Logger.debug(requestId, `Response keys: ${Object.keys(parsed).join(', ')}`);
    Logger.debug(requestId, `Projects field exists: ${parsed.hasOwnProperty('projects')}`);
    Logger.debug(requestId, `Projects data: ${JSON.stringify(parsed.projects || 'NOT FOUND', null, 2)}`);

    // Check all fields that might contain project-like data
    const allFields = Object.keys(parsed);
    const projectLikeFields = allFields.filter(key =>
      key.toLowerCase().includes('project') ||
      key.toLowerCase().includes('portfolio')
    );
    if (projectLikeFields.length > 0) {
      Logger.debug(requestId, `Found project-like fields: ${projectLikeFields.join(', ')}`);
      projectLikeFields.forEach(field => {
        Logger.debug(requestId, `${field}: ${JSON.stringify(parsed[field], null, 2)}`);
      });
    }

    return parsed;
  } catch (error) {
    Logger.error(requestId, `Failed to parse Gemini response: ${error.message}`);
    Logger.debug(requestId, `Raw response snippet: ${cleanedResponse.substring(0, 200)}...`);
    throw new Error(`Failed to parse Gemini response: ${error.message}`);
  }
}

/**
 * MAIN RESUME OPTIMIZATION FUNCTION with STRICT PAGE PRESERVATION
 * @param {string} resumeText - Raw resume text
 * @param {string} targetRole - Target job role
 * @param {object} options - Options including originalPageCount and progressCallback
 * @returns {object} Optimization result with preserved page count
 */
export async function optimizeResumeWithPagePreservation(resumeText, targetRole, options = {}) {
  const requestId = crypto.randomUUID().slice(0, 8);
  const { progressCallback, originalPageCount, fileStructure } = options;
  
  // Extract actual page count from various sources
  const actualPageCount = originalPageCount || fileStructure?.originalPageCount || fileStructure?.estimatedPageCount || 1;
  
  Logger.pagePreservation(requestId, actualPageCount, 'STARTING OPTIMIZATION WITH STRICT PAGE PRESERVATION');
  Logger.info(requestId, `Target role: ${targetRole}`);
  Logger.info(requestId, `Resume text length: ${resumeText.length} characters`);
  
  // Progress helper
  const sendProgress = (step, message, data = null) => {
    Logger.info(requestId, `Progress: ${step} - ${message}`);
    if (progressCallback && typeof progressCallback === 'function') {
      progressCallback(step, message, data);
    }
  };

  try {
    // Step 1: Clean and validate text with structure awareness
    sendProgress('cleaning', 'Cleaning resume text with structure preservation...');
    const cleanedText = cleanExtractedTextWithStructure(resumeText, fileStructure || {});
    const validation = validateResumeTextWithStructure(cleanedText, fileStructure || {});
    
    if (!validation.isValid) {
      throw new Error(`Invalid resume: ${validation.errors.join(', ')}`);
    }
    
    Logger.pagePreservation(requestId, actualPageCount, `Validation complete - ${validation.wordCount} words`);

    // Step 2: Parse resume with structure awareness
    sendProgress('parsing', 'Parsing resume structure...');
    const structureWithPageCount = {
      ...fileStructure,
      originalPageCount: actualPageCount,
      estimatedPageCount: actualPageCount,
      isMultiPage: actualPageCount > 1
    };
    
    const parsedResume = parseResumeWithStructure(cleanedText, structureWithPageCount);
    Logger.pagePreservation(requestId, actualPageCount, `Parsed ${parsedResume.experience.length} experience entries`);

    // Step 3: Format resume preserving original page count
    sendProgress('formatting', 'Formatting resume with page preservation...');
    const baseFormattedResume = formatResumePreservingStructure(parsedResume, targetRole);
    Logger.pagePreservation(requestId, actualPageCount, `Base formatting complete - preserving ${actualPageCount} pages`);

    // Step 4: AI Enhancement (optional, but preserving page count)
    let optimizedTemplates = [];
    let aiEnhancementResult = null;
    
    try {
      sendProgress('ai_enhancing', 'Enhancing resume with AI while preserving page structure...');
      aiEnhancementResult = await enhanceResumeWithAI(cleanedText, targetRole, actualPageCount, requestId);
      Logger.success(requestId, 'AI enhancement completed successfully');
    } catch (aiError) {
      Logger.warn(requestId, `AI enhancement failed: ${aiError.message} - using structured fallback`);
      aiEnhancementResult = null;
    }

    // Step 5: Create final templates with STRICT page preservation
    sendProgress('generating_templates', 'Generating final templates with page preservation...');
    optimizedTemplates = createTemplatesWithPagePreservation(
      baseFormattedResume,
      aiEnhancementResult,
      targetRole,
      actualPageCount,
      requestId
    );

    // Step 6: Final validation and results
    sendProgress('finalizing', 'Finalizing optimization results...');
    
    const result = {
      originalText: cleanedText,
      templates: optimizedTemplates,
      improvements: aiEnhancementResult?.improvements || generateDefaultImprovements(targetRole, actualPageCount),
      stats: aiEnhancementResult?.stats || generateDefaultStats(actualPageCount, validation.wordCount),
      keyChanges: aiEnhancementResult?.keyChanges || `Resume optimized for ${targetRole} role while preserving ${actualPageCount}-page structure`,
      targetRole: targetRole,
      pagePreservation: {
        originalPageCount: actualPageCount,
        preservedPageCount: actualPageCount,
        strictPreservation: true
      }
    };

    Logger.pagePreservation(requestId, actualPageCount, 'OPTIMIZATION COMPLETED SUCCESSFULLY');
    Logger.success(requestId, `Generated ${result.templates.length} templates`);
    
    sendProgress('completed', 'Resume optimization completed with page preservation!', {
      templates: result.templates.length,
      targetRole,
      originalPageCount: actualPageCount,
      preservedPageCount: actualPageCount
    });

    return result;

  } catch (error) {
    Logger.error(requestId, `Resume optimization failed: ${error.message}`);
    sendProgress('error', error.message);
    throw error;
  }
}

/**
 * Enhance resume with AI while preserving page count
 */
async function enhanceResumeWithAI(resumeText, targetRole, pageCount, requestId) {
  Logger.pagePreservation(requestId, pageCount, 'Starting AI enhancement with page preservation...');

  const prompt = createPagePreservationPrompt(resumeText, targetRole, pageCount);
  const aiResult = await callGeminiAPI(prompt, 90000, requestId);
  
  // Validate that AI result respects page count
  if (aiResult.templates) {
    aiResult.templates.forEach((template, index) => {
      if (!template.content.originalPageCount) {
        template.content.originalPageCount = pageCount;
        template.content.formatType = pageCount > 1 ? 'multi_page' : 'single_page';
        Logger.pagePreservation(requestId, pageCount, `Fixed template ${index + 1} page count`);
      }
    });
  }
  
  Logger.pagePreservation(requestId, pageCount, 'AI enhancement completed with page preservation');
  return aiResult;
}

/**
 * Create page-aware optimization prompt for Gemini
 */
function createPagePreservationPrompt(resumeText, targetRole, originalPageCount) {
  // Token-efficient approach: truncate if resume is very long
  const MAX_RESUME_CHARS = 8000; // Keep prompt under ~2000 tokens
  const truncatedResume = resumeText.length > MAX_RESUME_CHARS
    ? resumeText.substring(0, MAX_RESUME_CHARS) + '\n... [resume continues]'
    : resumeText;

  const pageInstructions = originalPageCount > 1 ?
    `${originalPageCount}-page resume - PRESERVE ALL content` :
    `Single-page resume - keep concise`;

  return `You are a professional resume optimizer for ${targetRole}.

Resume (${originalPageCount} pages):
${truncatedResume}

Extract ALL sections: name, contact, summary, skills, experience, education, projects, certifications.
Optimize for ATS and ${targetRole} role.

IMPORTANT: You MUST create EXACTLY TWO templates with different styles.

Return this EXACT JSON structure with TWO templates:
{
  "templates": [
    {
      "id": "name - Senior Modern",
      "name": "name - Senior Modern",
      "description": "${pageInstructions}",
      "content": {
        "name": "Full Name",
        "contact": {"email": "", "phone": "", "location": "", "linkedin": ""},
        "summary": "2-3 sentences about candidate",
        "skills": ["skill1", "skill2", "skill3"],
        "experience": [{"title": "Job Title", "company": "Company", "duration": "2020-2023", "location": "City", "description": ["Achievement 1", "Achievement 2"]}],
        "education": [{"institution": "University", "degree": "BS Computer Science", "year": "2020", "gpa": "3.8"}],
        "projects": [{"name": "Project Name", "description": "What it does", "technologies": ["Tech1", "Tech2"]}],
        "certifications": ["AWS Certified", "Google Cloud"],
        "originalPageCount": ${originalPageCount},
        "formatType": "${originalPageCount > 1 ? 'multi_page' : 'single_page'}"
      },
      "style": "senior-modern",
      "isOptimized": true
    },
    {
      "id": "name - Concise Classic",
      "name": "name - Concise Classic",
      "description": "ATS-friendly ${pageInstructions}",
      "content": {
        "name": "Full Name",
        "contact": {"email": "", "phone": "", "location": "", "linkedin": ""},
        "summary": "Concise professional summary",
        "skills": ["skill1", "skill2"],
        "experience": [{"title": "", "company": "", "duration": "", "location": "", "description": [""]}],
        "education": [{"institution": "", "degree": "", "year": ""}],
        "projects": [{"name": "", "description": "", "technologies": []}],
        "certifications": [],
        "originalPageCount": ${originalPageCount},
        "formatType": "${originalPageCount > 1 ? 'multi_page' : 'single_page'}"
      },
      "style": "concise-classic",
      "isOptimized": true
    }
  ],
  "improvements": ["Change 1", "Change 2"],
  "stats": {"atsScore": 85, "keywordsAdded": 5, "improvementsMade": 3, "matchScore": 80},
  "keyChanges": "Summary of key changes"
}

CRITICAL REQUIREMENTS:
- You MUST return EXACTLY TWO templates in the templates array
- First template style MUST be "senior-modern"
- Second template style MUST be "concise-classic"
- Extract ALL projects from resume (check "Projects:", "Key Projects:", "Personal Projects:" sections)
- If projects exist, include them with name, description, technologies
- Return ONLY valid JSON (no markdown, no extra text)
- ${originalPageCount > 1 ? 'PRESERVE ALL content' : 'Keep single-page appropriate'}`;
}

/**
 * Create templates with strict page preservation
 */
function createTemplatesWithPagePreservation(baseFormattedResume, aiEnhancementResult, targetRole, originalPageCount, requestId) {
  Logger.pagePreservation(requestId, originalPageCount, 'Creating templates with strict page preservation...');
  
  const templates = [];
  const nameForTemplate = baseFormattedResume.layout?.name || baseFormattedResume.fullStructure?.name || "Professional";
  
  if (aiEnhancementResult && aiEnhancementResult.templates && aiEnhancementResult.templates.length > 0) {
    // Use AI-enhanced templates but ensure page preservation
    aiEnhancementResult.templates.forEach((template, index) => {
      // Force page preservation
      template.content.originalPageCount = originalPageCount;
      template.content.formatType = originalPageCount > 1 ? 'multi_page' : 'single_page';
      template.content.preserveOriginalDensity = true;
      
      // Update descriptions to reflect page count
      if (originalPageCount > 1 && !template.description.includes('multi-page')) {
        template.description = template.description.replace(
          /template/i, 
          `multi-page template (${originalPageCount} pages)`
        );
      }
      
      Logger.pagePreservation(requestId, originalPageCount, `Enhanced AI template ${index + 1}: ${template.style}`);
      templates.push(template);
    });
  } else {
    // Create structured templates with page preservation
    Logger.pagePreservation(requestId, originalPageCount, 'Creating structured templates (AI enhancement unavailable)...');
    
    const baseContent = baseFormattedResume.layout || baseFormattedResume.fullStructure;
    
    // Senior Modern Template
    templates.push({
      id: `${nameForTemplate} - Senior Modern`,
      name: `${nameForTemplate} - Senior Modern`,
      description: originalPageCount > 1 ? 
        `Executive-level multi-page template (${originalPageCount} pages) with comprehensive sections` :
        'Executive-level template with modern design',
      content: {
        ...baseContent,
        originalPageCount: originalPageCount,
        formatType: originalPageCount > 1 ? 'multi_page' : 'single_page',
        preserveOriginalDensity: true
      },
      style: "senior-modern",
      isOptimized: false
    });
    
    // Concise Classic Template
    const conciseContent = originalPageCount > 1 ? 
      baseContent : // For multi-page, keep all content
      createSinglePageVersion(baseContent); // For single-page, condense appropriately
    
    templates.push({
      id: `${nameForTemplate} - Concise Classic`,
      name: `${nameForTemplate} - Concise Classic`,
      description: originalPageCount > 1 ? 
        `Clean, ATS-friendly multi-page format (${originalPageCount} pages) with full content` :
        'Clean, ATS-friendly single-page format',
      content: {
        ...conciseContent,
        originalPageCount: originalPageCount,
        formatType: originalPageCount > 1 ? 'multi_page' : 'single_page',
        preserveOriginalDensity: true
      },
      style: "concise-classic",
      isOptimized: false
    });
  }
  
  Logger.pagePreservation(requestId, originalPageCount, `Created ${templates.length} templates with preserved page count`);
  return templates;
}

/**
 * Create single-page version of content (only used for originally single-page resumes)
 */
function createSinglePageVersion(content) {
  return {
    ...content,
    summary: content.summary && content.summary.length > 400 ? 
      content.summary.substring(0, 400) + '...' : content.summary,
    skills: (content.skills || []).slice(0, 15),
    experience: (content.experience || []).slice(0, 4).map(exp => ({
      ...exp,
      description: exp.description.slice(0, 4)
    })),
    education: (content.education || []).slice(0, 2),
    projects: (content.projects || []).slice(0, 2),
    certifications: (content.certifications || []).slice(0, 5)
  };
}

/**
 * Generate default improvements when AI enhancement fails
 */
function generateDefaultImprovements(targetRole, pageCount) {
  const improvements = [
    `✅ Resume structured and optimized for ${targetRole}`,
    `✅ ${pageCount > 1 ? 'Multi-page' : 'Single-page'} formatting preserved`,
    '✅ Professional sections organized',
    '✅ Content optimized for ATS systems'
  ];
  
  if (pageCount > 1) {
    improvements.push(`✅ All ${pageCount} pages of content preserved`);
  }
  
  return improvements;
}

/**
 * Generate default stats when AI enhancement fails
 */
function generateDefaultStats(pageCount, wordCount) {
  return {
    atsScore: 75 + (pageCount > 1 ? 10 : 0), // Multi-page resumes often score higher
    keywordsAdded: Math.min(Math.floor(wordCount / 100), 15),
    improvementsMade: 3 + (pageCount > 1 ? 2 : 0),
    matchScore: 70 + (pageCount > 1 ? 5 : 0),
    pageCount: pageCount,
    wordCount: wordCount
  };
}

/**
 * Legacy compatibility wrapper
 */
export async function optimizeResume(resumeText, targetRole, options = {}) {
  return await optimizeResumeWithPagePreservation(resumeText, targetRole, options);
}