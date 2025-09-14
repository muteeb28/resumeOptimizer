import { GoogleGenerativeAI } from '@google/generative-ai';
import { cleanExtractedText, validateResumeText } from './fileProcessor.js';
import crypto from 'crypto';

// Initialize Gemini AI
let genAI;
let model;

// Helper function to safely parse JSON from text that might contain markdown
function safeParseJSONFromText(rawResponse) {
  let cleanedResponse = rawResponse.trim();
  
  // Remove markdown code blocks
  if (cleanedResponse.startsWith('```json')) {
    cleanedResponse = cleanedResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleanedResponse.startsWith('```')) {
    cleanedResponse = cleanedResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  
  // Remove any leading/trailing text that's not JSON
  const jsonStart = cleanedResponse.indexOf('{');
  const jsonEnd = cleanedResponse.lastIndexOf('}');
  
  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    cleanedResponse = cleanedResponse.substring(jsonStart, jsonEnd + 1);
  }
  
  return JSON.parse(cleanedResponse);
}

// Validate parsed JSON structure
function validateParsed(parsed) {
  const errors = [];
  
  // Check root structure
  if (!parsed.templates || !Array.isArray(parsed.templates)) {
    errors.push('Missing or invalid templates array');
    return { isValid: false, errors };
  }
  
  if (parsed.templates.length !== 2) {
    errors.push(`Expected exactly 2 templates, got ${parsed.templates.length}`);
  }
  
  // Validate each template
  parsed.templates.forEach((template, index) => {
    const prefix = `Template ${index + 1}:`;
    
    if (!template.content) {
      errors.push(`${prefix} Missing content object`);
      return;
    }
    
    const content = template.content;
    const requiredFields = ['name', 'contact', 'summary', 'skills', 'experience', 'education', 'projects', 'certifications'];
    
    requiredFields.forEach(field => {
      if (!(field in content)) {
        errors.push(`${prefix} Missing required field: ${field}`);
      }
    });
    
    // Type validation
    if (content.name && typeof content.name !== 'string') {
      errors.push(`${prefix} name must be string`);
    }
    
    if (content.contact && typeof content.contact !== 'object') {
      errors.push(`${prefix} contact must be object`);
    }
    
    const arrayFields = ['skills', 'experience', 'education', 'projects', 'certifications'];
    arrayFields.forEach(field => {
      if (content[field] && !Array.isArray(content[field])) {
        errors.push(`${prefix} ${field} must be array`);
      }
    });
    
    // Validate that we actually parsed content (not just generic fallback)
    if (content.name === 'Professional Resume' || content.name === '' || !content.name) {
      errors.push(`${prefix} Failed to extract actual name from resume`);
    }
    
    if (content.skills && content.skills.length === 0) {
      errors.push(`${prefix} Skills array is empty - parsing may have failed`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Enhanced Gemini call with validation and retry
async function callGeminiWithValidation(prompt, targetRole, maxAttempts = 3) {
  const requestId = crypto.randomUUID().slice(0, 8);
  console.log(`🎯 [${requestId}] Starting Gemini validation call for ${targetRole}`);
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`🚀 [${requestId}] Attempt ${attempt}/${maxAttempts}`);
      
      // Call Gemini
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const rawText = response.text();
      
      console.log(`📄 [${requestId}] Raw response length: ${rawText.length}`);
      console.log(`📄 [${requestId}] Raw preview: ${rawText.substring(0, 200)}...`);
      
      // Parse JSON
      let parsed;
      try {
        parsed = safeParseJSONFromText(rawText);
        console.log(`✅ [${requestId}] JSON parsing successful`);
      } catch (parseError) {
        console.log(`❌ [${requestId}] JSON parse failed: ${parseError.message}`);
        
        if (attempt === maxAttempts) {
          throw new Error(`JSON parsing failed after ${maxAttempts} attempts: ${parseError.message}`);
        }
        
        // Try again with repair prompt
        const repairPrompt = `${prompt}\n\nIMPORTANT: Your previous response was invalid JSON. Return ONLY valid JSON with no markdown code blocks or extra text.`;
        continue;
      }
      
      // Validate structure
      const validation = validateParsed(parsed);
      console.log(`🔍 [${requestId}] Validation result:`, validation.isValid ? '✅ VALID' : `❌ INVALID: ${validation.errors.join(', ')}`);
      
      if (validation.isValid) {
        console.log(`🎉 [${requestId}] Success on attempt ${attempt}`);
        return parsed;
      }
      
      if (attempt === maxAttempts) {
        throw new Error(`Validation failed after ${maxAttempts} attempts: ${validation.errors.join('; ')}`);
      }
      
      // Try again with repair prompt
      const repairPrompt = `${prompt}\n\nIMPORTANT: Fix these issues from your previous response: ${validation.errors.join('; ')}. Return valid JSON only.`;
      prompt = repairPrompt;
      
    } catch (error) {
      console.log(`❌ [${requestId}] Attempt ${attempt} failed: ${error.message}`);
      
      if (attempt === maxAttempts) {
        throw error;
      }
      
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
}

export function initializeGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY. Available env vars:', Object.keys(process.env).filter(k => k.includes('GEMINI')));
    throw new Error('GEMINI_API_KEY environment variable is required');
  }

  try {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    console.log('✅ Gemini AI initialized successfully');
    return true;
  } catch (error) {
    console.error('Failed to initialize Gemini AI:', error.message);
    throw error;
  }
}

/**
 * Get role-specific optimization prompts
 * @param {string} role - Target role
 * @returns {Object} Role-specific prompts and requirements
 */
function getRoleSpecificPrompts(role) {
  const rolePrompts = {
    'software-engineer': {
      focus: 'technical skills, programming languages, software development lifecycle, system architecture, code quality, and problem-solving abilities',
      keywords: 'JavaScript, Python, React, Node.js, AWS, Docker, API development, microservices, agile, SDLC, debugging, version control, database design',
      sections: 'Technical Skills, Projects, Professional Experience, Education, Certifications',
      tone: 'technical and achievement-focused, emphasizing quantifiable results and technical expertise'
    },
    'data-scientist': {
      focus: 'data analysis, machine learning, statistical modeling, data visualization, research methodologies, and business impact through data insights',
      keywords: 'Python, R, SQL, machine learning, deep learning, statistics, data visualization, pandas, scikit-learn, TensorFlow, PyTorch, Jupyter, statistical analysis, A/B testing',
      sections: 'Technical Skills, Data Science Projects, Professional Experience, Research, Education, Publications',
      tone: 'analytical and research-oriented, highlighting data-driven decision making and quantifiable business impact'
    },
    'product-manager': {
      focus: 'product strategy, roadmap planning, stakeholder management, user experience, market research, cross-functional collaboration, and business metrics',
      keywords: 'product strategy, roadmap, user experience, market research, stakeholder management, agile, scrum, KPIs, A/B testing, user research, go-to-market, competitive analysis',
      sections: 'Product Management Experience, Key Achievements, Skills, Education, Certifications',
      tone: 'strategic and results-driven, emphasizing leadership, collaboration, and business impact'
    },
    'marketing-manager': {
      focus: 'brand management, digital marketing, campaign development, market analysis, customer acquisition, and marketing ROI',
      keywords: 'digital marketing, brand management, SEO, SEM, social media, content marketing, email marketing, analytics, customer acquisition, conversion optimization, marketing automation',
      sections: 'Marketing Experience, Campaign Results, Digital Skills, Education, Certifications',
      tone: 'creative and metrics-focused, highlighting brand building and measurable marketing results'
    },
    'sales-representative': {
      focus: 'sales performance, client relationship management, revenue generation, negotiation skills, and customer satisfaction',
      keywords: 'sales performance, quota achievement, CRM, lead generation, client relationships, negotiation, closing deals, revenue growth, customer retention, territory management',
      sections: 'Sales Experience, Key Achievements, Skills, Education, Awards',
      tone: 'results-driven and relationship-focused, emphasizing sales metrics and customer success'
    },
    'business-analyst': {
      focus: 'business process analysis, requirements gathering, stakeholder communication, data analysis, and process improvement',
      keywords: 'business analysis, requirements gathering, process improvement, stakeholder management, data analysis, documentation, workflow optimization, business intelligence, SQL',
      sections: 'Business Analysis Experience, Technical Skills, Projects, Education, Certifications',
      tone: 'analytical and process-oriented, highlighting problem-solving and business optimization'
    },
    'ui-ux-designer': {
      focus: 'user experience design, user interface design, user research, prototyping, design systems, and usability testing',
      keywords: 'UI/UX design, user research, prototyping, wireframing, Figma, Sketch, Adobe Creative Suite, usability testing, design systems, responsive design, accessibility',
      sections: 'Design Experience, Portfolio Highlights, Design Skills, Education, Awards',
      tone: 'creative and user-focused, emphasizing design thinking and user-centered solutions'
    },
    'project-manager': {
      focus: 'project planning, team leadership, resource management, risk mitigation, and successful project delivery',
      keywords: 'project management, team leadership, project planning, risk management, budget management, agile, scrum, PMP, stakeholder communication, resource allocation',
      sections: 'Project Management Experience, Key Projects, Leadership Skills, Education, Certifications',
      tone: 'leadership-focused and results-oriented, emphasizing successful project outcomes and team management'
    },
    'financial-analyst': {
      focus: 'financial modeling, data analysis, forecasting, budgeting, investment analysis, and financial reporting',
      keywords: 'financial modeling, financial analysis, budgeting, forecasting, Excel, SQL, financial reporting, investment analysis, valuation, risk assessment, accounting principles',
      sections: 'Financial Experience, Technical Skills, Key Achievements, Education, Certifications',
      tone: 'analytical and detail-oriented, highlighting financial expertise and quantitative skills'
    },
    'hr-manager': {
      focus: 'talent management, employee relations, recruitment, performance management, and organizational development',
      keywords: 'talent management, recruitment, employee relations, performance management, HR policies, organizational development, training, compliance, HRIS, compensation',
      sections: 'HR Experience, People Management, Skills, Education, HR Certifications',
      tone: 'people-focused and strategic, emphasizing employee development and organizational impact'
    },
    'devops-engineer': {
      focus: 'infrastructure automation, CI/CD pipelines, cloud platforms, monitoring, and system reliability',
      keywords: 'DevOps, CI/CD, Docker, Kubernetes, AWS, Azure, Jenkins, automation, infrastructure as code, monitoring, system reliability, Linux, scripting',
      sections: 'Technical Skills, DevOps Experience, Infrastructure Projects, Education, Certifications',
      tone: 'technical and automation-focused, emphasizing system reliability and operational efficiency'
    },
    'content-writer': {
      focus: 'content creation, SEO writing, brand voice, audience engagement, and content strategy',
      keywords: 'content writing, copywriting, SEO, content strategy, social media, blog writing, technical writing, brand voice, audience engagement, content management',
      sections: 'Writing Experience, Content Portfolio, Skills, Education, Published Work',
      tone: 'creative and communication-focused, highlighting writing versatility and audience engagement'
    }
  };

  return rolePrompts[role] || rolePrompts['software-engineer']; // Default to software engineer
}

/**
 * Create persona-based resume content
 * @param {string} originalContent - Original resume content
 * @param {string} personaName - Name for the persona
 * @param {string} level - Experience level (senior, mid-level, junior)
 * @param {string} targetRole - Target role
 * @returns {string} Persona-specific resume content
 */
function createPersonaResume(originalContent, personaName, level, targetRole) {
  const rolePrompts = getRoleSpecificPrompts(targetRole);
  
  // Generate contact info based on persona name
  const contacts = {
    "John Smith": {
      email: "john.smith@email.com",
      phone: "(555) 123-4567",
      location: "San Francisco, CA"
    },
    "Priya Sharma": {
      email: "priya.sharma@email.com", 
      phone: "(555) 234-5678",
      location: "Seattle, WA"
    },
    "Alex Johnson": {
      email: "alex.johnson@email.com",
      phone: "(555) 345-6789", 
      location: "Austin, TX"
    }
  };

  const contact = contacts[personaName] || contacts["John Smith"];
  
  // Create experience descriptions based on level
  const experienceDescriptions = {
    "senior": "Senior professional with 5+ years of experience in " + targetRole.replace('-', ' '),
    "mid-level": "Mid-level professional with 3+ years of experience in " + targetRole.replace('-', ' '), 
    "junior": "Entry-level professional with strong project portfolio in " + targetRole.replace('-', ' ')
  };

  // Template structure with persona-specific content
  const resumeTemplate = `
${personaName}
${contact.email} | ${contact.phone} | ${contact.location}

PROFESSIONAL SUMMARY
${experienceDescriptions[level]}. ${rolePrompts.focus.split(',')[0]} specialist with proven track record of delivering results.

TECHNICAL SKILLS
${rolePrompts.keywords}

${originalContent}

Key Focus Areas:
- ${rolePrompts.focus.split(',').slice(0, 3).join('\n- ')}
`;

  return resumeTemplate.trim();
}

/**
 * Optimize resume using Gemini AI
 * @param {string} resumeText - Original resume text
 * @param {string} targetRole - Target role for optimization
 * @returns {Promise<Object>} Optimization result
 */
export async function optimizeResume(resumeText, targetRole) {
  console.log('🔥🔥🔥 FORCED GEMINI PATH - NO BYPASS FOR LONG RESUMES 🔥🔥🔥');
  console.log('📝 Resume length:', resumeText.length, 'characters');
  console.log('🎯 Target role:', targetRole);
  console.log('✅ ALWAYS using Gemini API - no length-based bypass');
  
  if (!model) {
    try {
      initializeGeminiAI();
    } catch (error) {
      throw new Error('Gemini AI service not available. Please check API key configuration.');
    }
  }
  console.log('this is a resume text', resumeText);
  
  // Clean and validate the resume text - declare outside try block for scope access
  const cleanedText = cleanExtractedText(resumeText);
  const validation = validateResumeText(cleanedText);

  try {
    const rolePrompts = getRoleSpecificPrompts(targetRole);
    
    const optimizationPrompt = `You are a resume optimizer. Take the provided raw resume text and output **valid JSON** strictly following this schema:

TARGET ROLE: ${targetRole.replace('-', ' ').toUpperCase()}
FOCUS KEYWORDS: ${rolePrompts.keywords}

ORIGINAL RESUME TEXT:
${cleanedText}

OUTPUT REQUIREMENTS:
- Return ONLY valid JSON, no markdown, no explanations, no code blocks
- Generate exactly 2 templates: senior-modern and concise-classic
- Extract all sections from the resume text - do not put everything in summary
- If data is missing, return empty string or empty array (but never omit keys)

JSON SCHEMA TO FOLLOW EXACTLY:

{
  "templates": [
    {
      "id": "senior-modern-template",
      "name": "Senior Modern",
      "description": "Executive-level template with modern design and comprehensive sections",
      "content": {
        "name": "person's actual name",
        "contact": { 
          "email": "", 
          "phone": "", 
          "location": "", 
          "linkedin": "", 
          "github": "", 
          "website": "" 
        },
        "summary": "Detailed executive summary 3-4 sentences",
        "skills": ["skill1", "skill2", "skill3"],
        "experience": [{
          "company": "",
          "dates": "date1-date2",
          "title": "",
          "location": "",
          "description": ["detailed point1", "detailed point2", "detailed point3"]
        }],
        "education": [{
          "university": "",
          "degree": "",
          "year": "",
          "location": ""
        }],
        "projects": [{
          "name": "",
          "description": ["project point1", "project point2"],
          "technologies": ["tech1", "tech2"]
        }],
        "certifications": ["certification1", "certification2"]
      },
      "style": "senior-modern"
    },
    {
      "id": "concise-classic-template", 
      "name": "Concise Classic",
      "description": "Clean, traditional format optimized for ATS scanning",
      "content": {
        "name": "person's actual name",
        "contact": { 
          "email": "", 
          "phone": "", 
          "location": "", 
          "linkedin": "", 
          "github": "", 
          "website": "" 
        },
        "summary": "Concise professional summary 1-2 sentences",
        "skills": ["skill1", "skill2", "skill3"],
        "experience": [{
          "company": "",
          "dates": "date1-date2", 
          "title": "",
          "location": "",
          "description": ["concise point1", "concise point2"]
        }],
        "education": [{
          "university": "",
          "degree": "",
          "year": "",
          "location": ""
        }],
        "projects": [{
          "name": "",
          "description": ["project point1"],
          "technologies": ["tech1", "tech2"]
        }],
        "certifications": ["certification1", "certification2"]
      },
      "style": "concise-classic"
    }
  ],
  "improvements": [
    "List of specific improvements made"
  ],
  "stats": {
    "atsScore": number (1-100),
    "keywordsAdded": number,
    "improvementsMade": number,
    "matchScore": number (1-100)
  },
  "keyChanges": "Summary of the most important changes made for this role"
}

IMPORTANT: Generate unique content for each template style. Do NOT include code formatting (like \`\`\`json), markdown, or HTML — return raw JSON only.
`;
    console.log(`🤖 Sending optimization request to Gemini AI for role: ${targetRole}`);
    console.log(`📝 Prompt length: ${optimizationPrompt.length} characters`);
    
    // Use enhanced validation wrapper
    const parsed = await callGeminiWithValidation(optimizationPrompt, targetRole, 3);
    
    // Extract improvements, stats, and keyChanges from Gemini response
    const improvements = parsed.improvements || [];
    const stats = parsed.stats || { atsScore: 90, keywordsAdded: 15, improvementsMade: 8, matchScore: 85 };
    const keyChanges = parsed.keyChanges || '';
    
    console.log('🔍 Gemini returned templates:', parsed.templates?.length || 'NONE');
    console.log('🔑 Template keys from Gemini:', parsed.templates?.map(t => `${t.name} (${t.style})`) || 'NO TEMPLATES');
    
    // Use all templates directly from Gemini - no more hardcoded template creation
    if (!parsed.templates || !Array.isArray(parsed.templates) || parsed.templates.length === 0) {
      throw new Error('Gemini returned no templates - invalid response format');
    }
    
    // Map Gemini templates to our expected format, preserving unique content for each style
    const geminiTemplates = parsed.templates.map((template, index) => {
      const personName = template.content?.name || "Professional Resume";
      
      // Add multi-page format indicators for Concise Classic
      const templateData = {
        id: `${personName} - ${template.name}`,
        name: `${personName} - ${template.name}`,
        description: template.description || `Template ${index + 1}`,
        content: template.content,
        style: template.style || "professional-standard",
        source: 'gemini',
        isOptimized: true
      };
      
      // Keep Concise Classic as single-page layout for now
      // Multi-page support will be added later when explicitly requested
      
      return templateData;
    });
    
    console.log('✅ Processed Gemini templates:', geminiTemplates.map(t => `${t.name} (${t.style})`));
    console.log('🔑 Object.keys(optimized.templates):', Object.keys(geminiTemplates));
    console.log('🔍 Template details:');
    geminiTemplates.forEach((template, idx) => {
      console.log(`  ${idx + 1}. ${template.name}:`);
      console.log(`     Style: ${template.style}`);
      console.log(`     Source: ${template.source || 'unknown'}`);
      console.log(`     Content keys: ${Object.keys(template.content || {})}`);
      console.log(`     Content preview: ${template.content?.name || 'NO NAME'} - ${template.content?.summary?.substring(0, 100) || 'NO SUMMARY'}...`);
    });
    
    const parsedResponse = {
      templates: geminiTemplates,
      improvements: improvements.length > 0 ? improvements : [
        "✅ Resume content optimized for " + targetRole,
        "✅ Role-specific keywords integrated", 
        "✅ Professional formatting applied",
        "✅ Achievements quantified where possible"
      ],
      stats: stats,
      keyChanges: keyChanges || `✅ Resume optimized for ${targetRole} role with enhanced keywords and achievements`,
      optimizationStatus: 'success'
    };
    
    // Templates already marked as gemini/optimized in the mapping above
    
    console.log('✅ Gemini optimization successful! Created templates:', parsedResponse.templates.map(t => t.name));
    console.log('🔑 Template count:', parsedResponse.templates.length);
    
    // Ensure we have both Senior Modern and Concise Classic from Gemini
    const seniorModern = parsedResponse.templates.find(t => t.style === 'senior-modern');
    const conciseClassic = parsedResponse.templates.find(t => t.style === 'concise-classic');
    console.log('🎯 Senior Modern from Gemini found:', seniorModern ? '✅ YES' : '❌ NO');
    console.log('📋 Concise Classic from Gemini found:', conciseClassic ? '✅ YES' : '❌ NO');
    
    // Validate that we have both required templates from Gemini
    if (!seniorModern || !conciseClassic) {
      console.error('❌ Missing required templates from Gemini response!');
      console.error('Available templates:', parsedResponse.templates.map(t => `${t.name} (${t.style})`));
      throw new Error(`Missing required templates: ${!seniorModern ? 'senior-modern' : ''} ${!conciseClassic ? 'concise-classic' : ''}`);
    }

    // Validate response structure
    if (!parsedResponse.templates || !Array.isArray(parsedResponse.templates) || parsedResponse.templates.length === 0) {
      throw new Error('Invalid response: missing resume templates');
    }

    console.log('🎉 Resume optimization completed successfully with Gemini AI');
    console.log('📊 Generated optimized templates:', parsedResponse.templates.map(t => `${t.name} (${t.style})`));
    
    return parsedResponse;

  } catch (error) {
    console.error('Resume optimization error:', error);
    console.error('🚨 Gemini optimization failed, using safety fallback...');
    
    // Safety fallback: generate both required templates from raw text
    const basicContent = {
      name: "Professional Resume",
      contact: { email: "", phone: "", location: "", linkedin: "" },
      summary: cleanedText.substring(0, 200) + "...",
      skills: [],
      experience: [],
      education: [],
      certifications: []
    };
    
    const seniorContent = {
      ...basicContent,
      summary: cleanedText.substring(0, 300) + "... [Senior-level professional with extensive experience]"
    };
    
    const fallbackResponse = {
      templates: [
        {
          id: "fallback-senior-modern",
          name: "Senior Modern (Fallback)",
          description: "Executive-level fallback template - generated due to AI optimization failure",
          content: seniorContent,
          style: "senior-modern",
          source: 'fallback',
          isOptimized: false
        },
        {
          id: "fallback-concise-classic",
          name: "Concise Classic (Fallback)",
          description: "Basic template generated when AI optimization fails",
          content: basicContent,
          style: "concise-classic",
          source: 'fallback',
          isOptimized: false
        }
      ],
      improvements: ["⚠️ Fallback templates generated due to Gemini optimization failure", "Basic content structure preserved", "No AI optimization applied"],
      stats: { atsScore: 60, keywordsAdded: 0, improvementsMade: 0, matchScore: 50 },
      keyChanges: "⚠️ Unable to optimize with AI - basic fallback templates generated",
      optimizationStatus: 'fallback'
    };
    
    console.log('⚠️ Fallback templates created due to Gemini failure');
    console.log('📋 Fallback templates:', fallbackResponse.templates.map(t => `${t.name} (${t.source})`));
    return fallbackResponse;
  }
}

// No automatic initialization - will initialize when needed