// Test frontend rendering with certificates
import fs from 'fs';

console.log('🧪 Testing Frontend Certificates Rendering\n');

async function testFrontendCertificates() {
  try {
    console.log('📤 Testing with optimized resume containing certificates...');
    
    // Use the comprehensive template we know has certificates
    const templateData = JSON.parse(fs.readFileSync('comprehensive-senior-modern-template.json', 'utf8'));
    
    console.log('📊 Template has certifications:', {
      count: templateData.content.certifications?.length || 0,
      data: templateData.content.certifications
    });
    
    // Test optimization API with this data
    const testPayload = {
      fileData: "Sample resume with certifications: AWS Certified Machine Learning - Specialty, Google Cloud Professional Data Engineer",
      targetRole: 'data-scientist'
    };
    
    const response = await fetch('http://localhost:3007/api/optimize-resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testPayload)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('✅ Optimization successful!');
    
    // Check the returned templates
    const data = result.data || result;
    const templates = data.templates;
    
    console.log(`\n📋 Generated ${templates.length} templates:`);
    
    templates.forEach((template, index) => {
      console.log(`\n${index + 1}. ${template.name} (${template.style})`);
      console.log(`   Has certifications: ${!!template.content.certifications}`);
      console.log(`   Certifications count: ${template.content.certifications?.length || 0}`);
      
      if (template.content.certifications && template.content.certifications.length > 0) {
        console.log('   📜 Certifications:');
        template.content.certifications.forEach((cert, idx) => {
          console.log(`     ${idx + 1}. ${cert}`);
        });
      }
    });
    
    // Test the data structure that would be sent to React
    const seniorModernTemplate = templates.find(t => 
      t.style === 'senior-modern' || t.name.includes('Senior Modern')
    );
    
    if (seniorModernTemplate) {
      console.log('\n🎯 Testing data structure for React component:');
      const reactData = seniorModernTemplate.content;
      
      console.log('Data passed to Resume component:', {
        name: reactData.name,
        hasCertifications: !!reactData.certifications,
        certificationsCount: reactData.certifications?.length,
        certificationsData: reactData.certifications
      });
      
      // Simulate parseResumeIntoPages function
      const maxItemsPerPage = {
        skills: 20,
        experience: 5,
        education: 3,
        certifications: 8,
        projects: 4
      };
      
      const remainingContent = {
        header: { name: reactData.name, pageNumber: 3 },
        education: reactData.education ? reactData.education.slice(0, maxItemsPerPage.education) : [],
        certifications: reactData.certifications ? reactData.certifications.slice(0, maxItemsPerPage.certifications) : [],
        projects: reactData.projects ? reactData.projects.slice(0, maxItemsPerPage.projects) : [],
        additionalSkills: reactData.skills ? reactData.skills.slice(maxItemsPerPage.skills) : []
      };
      
      console.log('\n📄 Page 3 sections that would be rendered:');
      console.log(`   Education: ${remainingContent.education.length} items`);
      console.log(`   Certifications: ${remainingContent.certifications.length} items`);
      console.log(`   Projects: ${remainingContent.projects.length} items`);
      console.log(`   Additional Skills: ${remainingContent.additionalSkills.length} items`);
      
      if (remainingContent.certifications.length > 0) {
        console.log('\n   📜 Certifications that should render:');
        remainingContent.certifications.forEach((cert, idx) => {
          console.log(`     ${idx + 1}. ${cert}`);
        });
      }
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    
    // Fallback: test with the static template
    console.log('\n🔄 Fallback: Testing with static template data...');
    
    try {
      const templateData = JSON.parse(fs.readFileSync('comprehensive-senior-modern-template.json', 'utf8'));
      const reactData = templateData.content;
      
      console.log('Static template certifications:', {
        count: reactData.certifications?.length || 0,
        data: reactData.certifications
      });
      
    } catch (fallbackError) {
      console.error('❌ Fallback test also failed:', fallbackError.message);
    }
  }
}

console.log('🚀 Starting frontend certificates test...');
testFrontendCertificates()
  .then(() => {
    console.log('\n✅ Frontend certificates test completed!');
    console.log('\n💡 If certificates are not showing in the browser:');
    console.log('1. Check browser console for the debug logs we added');
    console.log('2. Ensure the development server is running');
    console.log('3. Look for any React errors in the browser console');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Test failed:', error);
    process.exit(1);
  });