import { GoogleGenerativeAI } from '@google/generative-ai';
import { cleanExtractedText, validateResumeText } from './fileProcessor.js';

// Initialize Gemini AI
let genAI;
let model;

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
  if (!model) {
    try {
      initializeGeminiAI();
    } catch (error) {
      throw new Error('Gemini AI service not available. Please check API key configuration.');
    }
  }
  console.log('this is a resume text', resumeText);
  // Clean and validate the resume text
  const cleanedText = cleanExtractedText(resumeText);
  const validation = validateResumeText(cleanedText);

  try {
    const rolePrompts = getRoleSpecificPrompts(targetRole);
    
const optimizationPrompt = `
You are a professional resume optimization expert specializing in ${targetRole} roles.

TARGET ROLE: ${targetRole.replace('-', ' ').toUpperCase()}

ROLE-SPECIFIC REQUIREMENTS:
- Focus Area: ${rolePrompts.focus}
- Key Keywords: ${rolePrompts.keywords}
- Recommended Sections: ${rolePrompts.sections}
- Writing Tone: ${rolePrompts.tone}

ORIGINAL RESUME TEXT:
${cleanedText}

1. Use the template name as the person's name and use links for socials the one i sent u in prompt.
2. Education and experience should be same as the one i sent you in prompt but wording should be changed.
3. Align content with the ${targetRole} role.
4. Do not include any HTML, markdown, or extra formatting — return clean structured JSON only
5. Skills in templates array should be of type array with all the skills in format: ['python', 'nodejs']
6. Make the resume is contentfull and the content of the resume should be same as the given prompt.
7. Experience and education should contain lots of content and with dates as well.

Return the final result in the following **JSON format**. Each template's \`content\` must be a nested JSON object (not a string):

{
  "templates": [
    {
      "id": "name of the person",
      "name": "name of the person",
      "description": "experience of the person",
      "content": {
        "name": "name of the person",
        "contact": { "email": "", "phone": "", "location": "", "linkedin": "" },
        "summary": "",
        "skills": [],
        "experience": [{
          "company": "",
          "dates: "date1-date2",
          "title": "",
          "location: "",
          "description": ["poin1", "point2"]
        }],
        "education": [{
          "university": "",
          "degree": "",
          "year": ""
        }],
        "certifications": []
      },
      "style": "senior"
    },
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

Make each resume fully structured and unique. Do NOT include code formatting (like \`\`\`json), markdown, or HTML — return raw JSON only.
`;
    console.log(`🤖 Sending optimization request to Gemini AI for role: ${targetRole}`);
    
    // const result = await model.generateContent(optimizationPrompt);
    // const response = await result.response;
    // const text = response.text();
    // console.log('grok', process.env.GROK_API_KEY)
    // const response = await fetch('https://api.x.ai/v1/chat/completions', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.GROK_API_KEY}`, // Update this env var
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({
    //     model: 'grok-3', // You can also try 'grok-1.5' or 'grok-1'
    //     stream: false,
    //     temperature: 0.2,
    //     messages: [
    //       {
    //         role: 'system',
    //         content: 'You are a resume optimization expert specializing in persona-based role alignment.'
    //       },
    //       {
    //         role: 'user',
    //         content: optimizationPrompt
    //       }
    //     ]
    //   })
    // });


    // groq API
    console.log('before sending data check', optimizationPrompt);
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [
          {
            role: 'user',
            content: optimizationPrompt
          }
        ]
      })
    });
    
    console.log('response from the groq server', response);
    
    // FORCE TEMPLATE CONVERSION - always convert to templates regardless of parsing
    let parsedResponse;
    let resumeContent = '';
    let stats = { atsScore: 90, keywordsAdded: 15, improvementsMade: 8, matchScore: 85 };
    let improvements = [];
    let keyChanges = '';
    
    // Try to parse JSON first
    // Create different persona-based templates
    // const johnSmithContent = createPersonaResume(resumeContent, "John Smith", "senior", targetRole);
    // const priyaSharmaContent = createPersonaResume(resumeContent, "Priya Sharma", "mid-level", targetRole);
    // const alexJohnsonContent = createPersonaResume(resumeContent, "Alex Johnson", "junior", targetRole);
    // let parsed = JSON.parse(text);
    // grok AI response
    const data = await response.json();
    console.log('this is the data: ', data);
    const rawContent = data.choices?.[0]?.message?.content;
    let parsed = JSON.parse(rawContent);
    // console.log('response from ngrok', parsed);
    const johnSmithContent = parsed.templates[0].content;
    // const priyaSharmaContent = parsed.templates[0].content;
    // const alexJohnsonContent = parsed.templates[0].content;
    improvements = parsed.improvements || [];
    stats = parsed.stats || stats;
    keyChanges = parsed.keyChanges || '';
    
    console.log('this is from the api response', parsed.templates[0]?.content);
    parsedResponse = {
      templates: [
        {
          id: parsed?.templates[0]?.content?.name,
          name: parsed?.templates[0]?.content?.name,
          description: parsed?.templates[0]?.content?.description,
          content: parsed?.templates[0].content,
          style: "senior"
        },
        {
          id: parsed?.templates[0]?.content?.name,
          name: parsed?.templates[0]?.content?.name,
          description: parsed?.templates[0]?.content?.description,
          content: parsed?.templates[0].content,
          style: "senior"
        },
        {
          id: parsed?.templates[0]?.content?.name,
          name: parsed?.templates[0]?.content?.name,
          description: parsed?.templates[0]?.content?.description,
          content: parsed?.templates[0].content,
          style: "senior"
        }
      ],
      improvements: improvements.length > 0 ? improvements : [
        "Resume content optimized for " + targetRole,
        "Role-specific keywords integrated", 
        "Professional formatting applied",
        "Achievements quantified where possible"
      ],
      stats: stats,
      keyChanges: keyChanges || `Resume optimized for ${targetRole} role with enhanced keywords and achievements`
    };
    
    console.log('✅ Created templates:', parsedResponse.templates.map(t => t.name));

    // Validate response structure
    if (!parsedResponse.templates || !Array.isArray(parsedResponse.templates) || parsedResponse.templates.length === 0) {
      throw new Error('Invalid response: missing resume templates');
    }

    console.log('📝 Resume optimization completed successfully');
    
    return parsedResponse;

  } catch (error) {
    console.error('Resume optimization error:', error);
    throw new Error(`Failed to optimize resume: ${error.message}`);
  }
}

// No automatic initialization - will initialize when needed