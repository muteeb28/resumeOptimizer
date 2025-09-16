import fetch from 'node-fetch';
import fs from 'fs';

const testResumeText = `John Smith
Software Engineer
john.smith@email.com | (555) 123-4567 | linkedin.com/in/johnsmith

SUMMARY
Software engineer with 3 years of experience in web development using React and Node.js.

EXPERIENCE
Software Engineer - TechCorp
2022 - Present
• Developed web applications using React and Node.js
• Improved application performance by 30%
• Collaborated with team members on projects

Junior Developer - StartupXYZ  
2021 - 2022
• Built RESTful APIs using Node.js
• Implemented basic testing procedures
• Worked with cross-functional teams

EDUCATION
State University
Bachelor of Science in Computer Science
2017 - 2021

SKILLS
JavaScript, React, Node.js, Python, SQL, Git`;

console.log('🚀 Testing Senior Modern Template Flow\n');

async function testResumeOptimization() {
  try {
    console.log('📤 Sending resume for optimization...');
    
    const response = await fetch('http://localhost:3007/api/optimize-resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileData: testResumeText,
        targetRole: 'software-engineer'
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('✅ Resume optimization successful!');
    console.log('📊 Full response:', JSON.stringify(result, null, 2));
    
    console.log('\n📋 Templates Generated:');
    if (!result.templates || !Array.isArray(result.templates)) {
      console.log('❌ No templates found in response');
      console.log('Available keys:', Object.keys(result));
      if (result.data) {
        console.log('Data keys:', Object.keys(result.data));
        result.templates = result.data.templates;
      }
    }
    
    if (result.templates && Array.isArray(result.templates)) {
      result.templates.forEach((template, index) => {
      console.log(`${index + 1}. ${template.name}`);
      console.log(`   Style: ${template.style}`);
      console.log(`   Description: ${template.description}`);
      console.log(`   ID: ${template.id}`);
      });
    } else {
      console.log('❌ No valid templates array found');
      return;
    }
    
    console.log('\n🎯 Checking Senior Modern Template...');
    const seniorModernTemplate = result.templates.find(t => 
      t.style === 'senior-modern' || t.name.includes('Senior Modern')
    );
    
    if (seniorModernTemplate) {
      console.log('✅ Senior Modern template found!');
      console.log(`   Name: ${seniorModernTemplate.name}`);
      console.log(`   Style: ${seniorModernTemplate.style}`);
      console.log(`   Has content: ${!!seniorModernTemplate.content}`);
      console.log(`   Contact info: ${!!seniorModernTemplate.content.contact}`);
      console.log(`   Experience entries: ${seniorModernTemplate.content.experience?.length || 0}`);
      console.log(`   Skills count: ${seniorModernTemplate.content.skills?.length || 0}`);
      
      // Save the Senior Modern template for inspection
      fs.writeFileSync(
        'senior-modern-template-test.json', 
        JSON.stringify(seniorModernTemplate, null, 2)
      );
      console.log('📁 Senior Modern template saved to senior-modern-template-test.json');
      
    } else {
      console.log('❌ Senior Modern template not found!');
      console.log('Available templates:', result.templates.map(t => `${t.name} (${t.style})`));
    }
    
    // Use data wrapper if needed
    const data = result.data || result;
    
    console.log('\n📊 Optimization Stats:');
    if (data.stats) {
      console.log(`   ATS Score: ${data.stats.atsScore}`);
      console.log(`   Keywords Added: ${data.stats.keywordsAdded}`);
      console.log(`   Improvements Made: ${data.stats.improvementsMade}`);
      console.log(`   Match Score: ${data.stats.matchScore}`);
    }
    
    console.log('\n🔄 Key Changes Made:');
    if (data.keyChanges) {
      console.log(data.keyChanges);
    }
    
    console.log('\n✨ Improvements:');
    if (data.improvements && Array.isArray(data.improvements)) {
      data.improvements.forEach((improvement, index) => {
        console.log(`   ${index + 1}. ${improvement}`);
      });
    }
    
    return result;
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    throw error;
  }
}

// Run the test
testResumeOptimization()
  .then(() => {
    console.log('\n🎉 Senior Modern template flow test completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Test failed:', error);
    process.exit(1);
  });