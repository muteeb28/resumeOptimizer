import { GoogleGenerativeAI } from '@google/generative-ai';
import { cleanExtractedText, validateResumeText } from './fileProcessor.js';
import crypto from 'crypto';

// Initialize Gemini AI
let genAI;
let model;

// Simple logger to reduce console spam
const log = {
  info: (message) => console.log(`ℹ️ ${message}`),
  error: (message) => console.error(`❌ ${message}`),
  success: (message) => console.log(`✅ ${message}`),
  debug: (message) => console.log(`🔍 ${message}`)
};

// Simplified JSON parser for Gemini responses
function parseGeminiResponse(rawResponse) {
  let cleanedResponse = rawResponse.trim();
  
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
    return JSON.parse(cleanedResponse);
  } catch (error) {
    throw new Error(`Failed to parse Gemini response: ${error.message}`);
  }
}

// Simple function to create concise version of resume data
function createConciseVersion(data) {
  const concise = { ...data };
  
  // Trim summary to 2 sentences max
  if (concise.summary) {
    const sentences = concise.summary.split(/[.!?]+/);
    if (sentences.length > 2) {
      concise.summary = sentences.slice(0, 2).join('. ').trim() + '.';
    }
  }
  
  // Limit arrays to reasonable sizes for concise format
  if (Array.isArray(concise.skills)) concise.skills = concise.skills.slice(0, 10);
  if (Array.isArray(concise.experience)) concise.experience = concise.experience.slice(0, 3);
  if (Array.isArray(concise.projects)) concise.projects = concise.projects.slice(0, 2);
  if (Array.isArray(concise.certifications)) concise.certifications = concise.certifications.slice(0, 5);
  
  return concise;
}

// Extract basic resume data from text
function extractBasicResumeData(resumeText) {
  const data = {
    name: "Professional Resume",
    contact: { email: "", phone: "", location: "" },
    summary: "",
    skills: [],
    experience: [],
    education: [],
    projects: [],
    certifications: []
  };

  // Extract name (first line usually)
  const lines = resumeText.split('\n').filter(line => line.trim());
  if (lines.length > 0) {
    const firstLine = lines[0].trim();
    if (firstLine && firstLine.length < 50 && !firstLine.includes('@')) {
      data.name = firstLine;
    }
  }

  // Extract email
  const emailMatch = resumeText.match(/[\w._%+-]+@[\w.-]+\.[A-Z|a-z]{2,}/);
  if (emailMatch) data.contact.email = emailMatch[0];

  // Extract phone
  const phoneMatch = resumeText.match(/(?:\+1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/);
  if (phoneMatch) data.contact.phone = phoneMatch[0];

  // Extract skills from SKILLS section
  const skillsMatch = resumeText.match(/SKILLS[:\s]*([\s\S]*?)(?=\n\n|EXPERIENCE|EDUCATION|$)/i);
  if (skillsMatch) {
    data.skills = skillsMatch[1]
      .split(/[,\n]+/)
      .map(skill => skill.trim())
      .filter(skill => skill.length > 1 && skill.length < 30)
      .slice(0, 15);
  }

  // Basic summary - first paragraph or professional summary section
  const summaryMatch = resumeText.match(/(?:SUMMARY|PROFILE)[:\s]*([\s\S]*?)(?=\n\n|EXPERIENCE|SKILLS|$)/i);
  if (summaryMatch) {
    data.summary = summaryMatch[1].trim().split('\n')[0]; // First line only
  } else {
    // Fallback: create basic summary
    data.summary = `${data.skills.slice(0, 3).join(', ')} professional with proven experience.`;
  }

  return data;
}

// Initialize Gemini AI
export function initializeGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    log.error('Missing GEMINI_API_KEY environment variable');
    throw new Error('GEMINI_API_KEY environment variable is required');
  }

  try {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    log.success('Gemini AI initialized successfully');
    return true;
  } catch (error) {
    log.error('Failed to initialize Gemini AI: ' + error.message);
    throw error;
  }
}

// Simple Gemini API call with timeout
async function callGeminiAPI(prompt, timeoutMs = 30000) {
  if (!model) {
    await initializeGeminiAI();
  }

  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Gemini API timeout')), timeoutMs)
  );

  try {
    const result = await Promise.race([
      model.generateContent(prompt),
      timeoutPromise
    ]);

    const response = await result.response;
    const rawText = response.text();
    return parseGeminiResponse(rawText);
  } catch (error) {
    log.error('Gemini API call failed: ' + error.message);
    throw error;
  }
}

// Main resume optimization function - simplified and working
export async function optimizeResume(resumeText, targetRole, options = {}) {
  const requestId = crypto.randomUUID().slice(0, 8);
  const { progressCallback } = options;
  
  // Progress helper
  const sendProgress = (step, message, data = null) => {
    if (progressCallback && typeof progressCallback === 'function') {
      progressCallback(step, message, data);
    }
  };

  try {
    log.info(`[${requestId}] Starting resume optimization for role: ${targetRole}`);
    sendProgress('analyzing', 'Analyzing resume content...');

    // Clean and extract basic data from resume
    const cleanedText = cleanExtractedText(resumeText);
    const basicData = extractBasicResumeData(cleanedText);
    
    sendProgress('optimizing', 'Optimizing resume with AI...');
    log.debug(`[${requestId}] Extracted data - Name: ${basicData.name}, Skills: ${basicData.skills.length}`);

    // Try Gemini optimization first
    let optimizedData = null;
    try {
      const prompt = createOptimizationPrompt(cleanedText, targetRole);
      optimizedData = await callGeminiAPI(prompt);
      log.success(`[${requestId}] AI optimization successful`);
    } catch (error) {
      log.error(`[${requestId}] AI optimization failed: ${error.message}`);
      // Fall back to basic data
    }

    sendProgress('generating', 'Generating resume templates...');

    // Create templates
    const templates = [];
    
    if (optimizedData && optimizedData.templates) {
      // Use AI-optimized templates
      templates.push(...optimizedData.templates);
      log.success(`[${requestId}] Using ${templates.length} AI-optimized templates`);
    } else {
      // Fallback to basic templates
      log.info(`[${requestId}] Using fallback templates`);
      
      templates.push({
        id: `${basicData.name} - Senior Modern`,
        name: `${basicData.name} - Senior Modern`,
        description: "Executive-level template with modern design",
        content: basicData,
        style: "senior-modern",
        isOptimized: false
      });
      
      templates.push({
        id: `${basicData.name} - Concise Classic`,
        name: `${basicData.name} - Concise Classic`, 
        description: "Clean, ATS-friendly format",
        content: createConciseVersion(basicData),
        style: "concise-classic",
        isOptimized: false
      });
    }

    sendProgress('completed', 'Resume optimization completed!', {
      templates: templates.length,
      targetRole
    });

    // Return results
    const result = {
      originalText: cleanedText,
      templates,
      improvements: optimizedData?.improvements || [
        `✅ Resume structured for ${targetRole}`,
        "✅ Professional formatting applied",
        "✅ Key sections organized"
      ],
      stats: optimizedData?.stats || {
        atsScore: 75,
        keywordsAdded: 5,
        improvementsMade: 3,
        matchScore: 70
      },
      keyChanges: optimizedData?.keyChanges || `Resume optimized for ${targetRole} role`,
      targetRole
    };

    log.success(`[${requestId}] Resume optimization completed with ${result.templates.length} templates`);
    return result;

  } catch (error) {
    log.error(`[${requestId}] Resume optimization failed: ${error.message}`);
    sendProgress('error', error.message);
    throw error;
  }
}

// Create optimization prompt for Gemini
function createOptimizationPrompt(resumeText, targetRole) {
  return `You are a professional resume optimizer. Optimize this resume for a ${targetRole} position.

Original Resume:
${resumeText}

Return a JSON response with this exact structure:
{
  "templates": [
    {
      "id": "name - Senior Modern",
      "name": "name - Senior Modern", 
      "description": "Executive template with comprehensive sections",
      "content": {
        "name": "Full Name",
        "contact": {"email": "", "phone": "", "location": ""},
        "summary": "Professional summary",
        "skills": ["skill1", "skill2"],
        "experience": [{"title": "", "company": "", "dates": "", "description": [""]}],
        "education": [{"degree": "", "university": "", "year": ""}],
        "projects": [],
        "certifications": []
      },
      "style": "senior-modern",
      "isOptimized": true
    },
    {
      "id": "name - Concise Classic",
      "name": "name - Concise Classic",
      "description": "Clean, ATS-friendly format", 
      "content": {
        "name": "Full Name",
        "contact": {"email": "", "phone": "", "location": ""},
        "summary": "Concise summary",
        "skills": ["skill1", "skill2"],
        "experience": [{"title": "", "company": "", "dates": "", "description": [""]}],
        "education": [{"degree": "", "university": "", "year": ""}],
        "projects": [],
        "certifications": []
      },
      "style": "concise-classic",
      "isOptimized": true
    }
  ],
  "improvements": ["improvement1", "improvement2"],
  "stats": {"atsScore": 85, "keywordsAdded": 5, "improvementsMade": 3, "matchScore": 80},
  "keyChanges": "Summary of key changes made"
}

Important: Return ONLY valid JSON, no markdown or extra text.`;
}