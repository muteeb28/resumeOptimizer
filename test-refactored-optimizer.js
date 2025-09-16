// Test script for the refactored optimizeResume function
const sampleResumeText = `
JOHN SMITH
Email: john.smith@email.com
Phone: (555) 123-4567
Location: New York, NY
LinkedIn: linkedin.com/in/johnsmith

PROFESSIONAL SUMMARY
Senior Software Engineer with 5+ years of experience in full-stack development.

TECHNICAL SKILLS
JavaScript, Python, React, Node.js, AWS, Docker, PostgreSQL

WORK EXPERIENCE

Software Engineer | TechCorp | 2021-2024 | San Francisco, CA
• Developed scalable web applications serving 100K+ users
• Led team of 4 developers in microservices migration
• Implemented CI/CD pipelines reducing deployment time by 70%

Junior Developer | StartupXYZ | 2019-2021 | San Francisco, CA
• Built responsive web applications using React
• Optimized database queries improving performance by 40%

EDUCATION
Bachelor of Science in Computer Science | Stanford University | 2019

PROJECTS
E-commerce Platform
• Built full-stack e-commerce solution with React and Node.js
• Integrated payment processing and inventory management

CERTIFICATIONS
AWS Certified Developer Associate | 2023
React Developer Certification | 2022
`;

async function testOptimizer() {
  console.log('🧪 Testing refactored optimizeResume function...\n');
  
  try {
    // Test 1: Skip optimization (raw data)
    console.log('📋 Test 1: Skip optimization (raw data)');
    const testCurlCommand1 = `curl -X POST http://localhost:3007/api/optimize \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetRole": "software-engineer",
    "fileData": "${sampleResumeText.replace(/\n/g, '\\n').replace(/"/g, '\\"')}",
    "options": {
      "skipOptimization": true,
      "requestedTemplate": "both"
    }
  }'`;
  
    console.log('Curl command:\n', testCurlCommand1);
    console.log('\n---\n');
    
    // Test 2: Concise Classic only (no Gemini)
    console.log('📋 Test 2: Concise Classic only (no Gemini)');
    const testCurlCommand2 = `curl -X POST http://localhost:3007/api/optimize \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetRole": "software-engineer", 
    "fileData": "${sampleResumeText.replace(/\n/g, '\\n').replace(/"/g, '\\"')}",
    "options": {
      "requestedTemplate": "concise-classic-only",
      "skipOptimization": false
    }
  }'`;
  
    console.log('Curl command:\n', testCurlCommand2);
    console.log('\n---\n');
    
    // Test 3: Full Gemini optimization
    console.log('📋 Test 3: Full Gemini optimization (will likely fail due to 503 but shows fallback)');
    const testCurlCommand3 = `curl -X POST http://localhost:3007/api/optimize \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetRole": "software-engineer",
    "fileData": "${sampleResumeText.replace(/\n/g, '\\n').replace(/"/g, '\\"')}",
    "options": {
      "requestedTemplate": "both", 
      "skipOptimization": false
    }
  }'`;
  
    console.log('Curl command:\n', testCurlCommand3);
    
    console.log('\n🔍 Note: The current function signature still needs updating in server.js');
    console.log('The server.js file needs to be modified to pass the options parameter.');
    
  } catch (error) {
    console.error('❌ Test error:', error);
  }
}

testOptimizer();