import { optimizeResume } from './server/services/resumeOptimizer.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleResume = `John Doe
Email: john.doe@email.com
Phone: (555) 123-4567

EXPERIENCE
Software Developer at TechCorp (2022-2024)
- Developed web applications using JavaScript and React
- Collaborated with team members on various projects
- Fixed bugs and improved code quality

Junior Developer at StartupInc (2021-2022)
- Built mobile applications using React Native
- Worked with APIs and databases
- Participated in code reviews

EDUCATION
Bachelor of Science in Computer Science
State University (2017-2021)
GPA: 3.7

SKILLS
- Programming languages: JavaScript, Python, Java
- Frameworks: React, Node.js, Express
- Databases: MySQL, MongoDB
- Tools: Git, Docker, AWS`;

async function testOptimization() {
  try {
    // Test Software Engineer
    console.log('🚀 Testing Gemini AI optimization for Software Engineer role...');
    const swResult = await optimizeResume(sampleResume, 'software-engineer');
    console.log('\n✅ Software Engineer optimization completed!');
    console.log('📊 Stats:', swResult.stats);
    console.log('📄 Preview:', swResult.optimizedResume.substring(0, 200) + '...');
    
    // Test Product Manager  
    console.log('\n\n🚀 Testing Gemini AI optimization for Product Manager role...');
    const pmResult = await optimizeResume(sampleResume, 'product-manager');
    console.log('\n✅ Product Manager optimization completed!');
    console.log('📊 Stats:', pmResult.stats);
    console.log('📄 Preview:', pmResult.optimizedResume.substring(0, 200) + '...');
    
    // Test Data Scientist
    console.log('\n\n🚀 Testing Gemini AI optimization for Data Scientist role...');
    const dsResult = await optimizeResume(sampleResume, 'data-scientist');
    console.log('\n✅ Data Scientist optimization completed!');
    console.log('📊 Stats:', dsResult.stats);
    console.log('📄 Preview:', dsResult.optimizedResume.substring(0, 200) + '...');
    
    console.log('\n🎉 All role-specific optimizations completed successfully!');
    
  } catch (error) {
    console.error('❌ Optimization failed:', error.message);
    console.error('Details:', error);
  }
}

testOptimization();