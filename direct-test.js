import { optimizeResume } from './server/services/resumeOptimizer.js';
import { extractTextFromFile } from './server/services/fileProcessor.js';
import dotenv from 'dotenv';

dotenv.config();

const testResume = `John Smith
Software Engineer
Email: john.smith@email.com | Phone: (555) 123-4567

SUMMARY
Experienced software engineer with 5+ years in full-stack development.

EXPERIENCE
Senior Software Engineer - TechCorp (2020-2024)
• Developed scalable web applications using React and Node.js
• Led a team of 3 junior developers
• Implemented CI/CD pipelines improving deployment efficiency by 40%

Software Engineer - StartupXYZ (2018-2020)
• Built REST APIs serving 100K+ daily users
• Worked with PostgreSQL and MongoDB databases
• Collaborated with product managers on feature requirements

EDUCATION
Bachelor of Science in Computer Science
University of Technology (2014-2018)
GPA: 3.8/4.0

SKILLS
JavaScript, Python, React, Node.js, AWS, Docker, PostgreSQL, MongoDB`;

async function directTest() {
  try {
    console.log('🚀 Testing direct optimization with Software Engineer role...');
    
    const result = await optimizeResume(testResume, 'software-engineer');
    
    console.log('\n✅ SUCCESS! Optimization completed!');
    console.log('\n📊 Stats:', JSON.stringify(result.stats, null, 2));
    console.log('\n📝 First 3 improvements:');
    result.improvements.slice(0, 3).forEach((imp, i) => {
      console.log(`  ${i + 1}. ${imp}`);
    });
    console.log('\n🎨 Templates generated:', result.templates.length);
    if (result.templates.length > 0) {
      console.log('Template names:', result.templates.map(t => t.name || t.style));
      console.log('\n📄 First template structure:');
      const firstTemplate = result.templates[0];
      console.log('Template keys:', Object.keys(firstTemplate));
      if (firstTemplate.content) {
        const contentStr = typeof firstTemplate.content === 'string' ? firstTemplate.content : JSON.stringify(firstTemplate.content, null, 2);
        console.log('Content preview:', contentStr.substring(0, 300) + '...');
      } else {
        console.log('No content field - showing structure:', JSON.stringify(firstTemplate, null, 2).substring(0, 500) + '...');
      }
    }
    
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error('Details:', error);
  }
}

directTest();