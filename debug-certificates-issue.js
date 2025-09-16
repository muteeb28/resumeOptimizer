// Debug script to trace certificates data flow issue

import fs from 'fs';

console.log('🔍 Debugging Certificates Display Issue\n');

// Step 1: Check the template data
console.log('📄 Step 1: Checking Template Data...');
try {
  const templateData = JSON.parse(fs.readFileSync('comprehensive-senior-modern-template.json', 'utf8'));
  
  console.log('Template Structure:');
  console.log(`  - ID: ${templateData.id}`);
  console.log(`  - Name: ${templateData.name}`);
  console.log(`  - Style: ${templateData.style}`);
  
  console.log('\nContent Analysis:');
  const content = templateData.content;
  console.log(`  - Name: ${content.name}`);
  console.log(`  - Has Contact: ${!!content.contact}`);
  console.log(`  - Has Summary: ${!!content.summary}`);
  console.log(`  - Experience Entries: ${content.experience?.length || 0}`);
  console.log(`  - Education Entries: ${content.education?.length || 0}`);
  console.log(`  - Skills Count: ${content.skills?.length || 0}`);
  console.log(`  - Projects Count: ${content.projects?.length || 0}`);
  console.log(`  - Certifications Count: ${content.certifications?.length || 0}`);
  console.log(`  - Awards Count: ${content.awards?.length || 0}`);
  
  if (content.certifications && content.certifications.length > 0) {
    console.log('\n✅ CERTIFICATES FOUND in Template:');
    content.certifications.forEach((cert, idx) => {
      console.log(`  ${idx + 1}. "${cert}"`);
    });
  } else {
    console.log('\n❌ NO CERTIFICATES found in template');
  }
  
} catch (error) {
  console.error('❌ Error reading template file:', error.message);
}

// Step 2: Test the Resume parsing logic
console.log('\n📋 Step 2: Testing Resume Data Parsing Logic...');

// Simulate the parseResumeIntoPages function logic
function debugParseResumeIntoPages(data) {
  console.log('\nInput data to parseResumeIntoPages:');
  console.log(`  - Name: ${data.name}`);
  console.log(`  - Certifications: ${JSON.stringify(data.certifications)}`);
  
  const maxItemsPerPage = {
    skills: 20,
    experience: 5,
    education: 3,
    certifications: 8,
    projects: 4
  };

  const pages = [];

  // Page 1: Header + Summary + Skills
  pages.push({
    pageNumber: 1,
    sections: {
      header: {
        name: data.name,
        contact: data.contact
      },
      summary: data.summary,
      skills: data.skills ? data.skills.slice(0, maxItemsPerPage.skills) : [],
      domains: data.domains || []
    }
  });

  // Page 2: Experience
  if (data.experience && data.experience.length > 0) {
    pages.push({
      pageNumber: 2,
      sections: {
        header: { name: data.name, pageNumber: 2 },
        experience: data.experience.slice(0, maxItemsPerPage.experience)
      }
    });
  }

  // Page 3: Education + Certifications + Projects + Additional content
  const remainingContent = {
    header: { name: data.name, pageNumber: 3 },
    education: data.education ? data.education.slice(0, maxItemsPerPage.education) : [],
    certifications: data.certifications ? data.certifications.slice(0, maxItemsPerPage.certifications) : [],
    projects: data.projects ? data.projects.slice(0, maxItemsPerPage.projects) : [],
    additionalSkills: data.skills ? data.skills.slice(maxItemsPerPage.skills) : []
  };

  console.log('\nPage 3 Content Processing:');
  console.log(`  - Input certifications: ${JSON.stringify(data.certifications)}`);
  console.log(`  - After slicing: ${JSON.stringify(remainingContent.certifications)}`);
  console.log(`  - Max allowed: ${maxItemsPerPage.certifications}`);

  // Only add page 3 if there's content
  if (remainingContent.education.length > 0 || remainingContent.certifications.length > 0 || 
      remainingContent.projects.length > 0 || remainingContent.additionalSkills.length > 0) {
    pages.push({
      pageNumber: 3,
      sections: remainingContent
    });
    console.log('✅ Page 3 added with content');
  } else {
    console.log('❌ Page 3 NOT added - no content detected');
  }

  return pages;
}

// Test with the template data
try {
  const templateData = JSON.parse(fs.readFileSync('comprehensive-senior-modern-template.json', 'utf8'));
  const testData = templateData.content;
  
  const parsedPages = debugParseResumeIntoPages(testData);
  
  console.log(`\n📊 Parsed into ${parsedPages.length} pages:`);
  parsedPages.forEach((page, idx) => {
    console.log(`\nPage ${page.pageNumber}:`);
    const sections = page.sections;
    Object.keys(sections).forEach(sectionKey => {
      const sectionData = sections[sectionKey];
      if (Array.isArray(sectionData)) {
        console.log(`  - ${sectionKey}: ${sectionData.length} items`);
        if (sectionKey === 'certifications' && sectionData.length > 0) {
          console.log('    📜 Certifications:');
          sectionData.forEach((cert, i) => {
            console.log(`      ${i + 1}. ${cert}`);
          });
        }
      } else if (typeof sectionData === 'object' && sectionData !== null) {
        console.log(`  - ${sectionKey}: [object with ${Object.keys(sectionData).length} properties]`);
      } else {
        console.log(`  - ${sectionKey}: ${sectionData ? 'present' : 'null'}`);
      }
    });
  });
  
} catch (error) {
  console.error('❌ Error in parsing test:', error.message);
}

console.log('\n🔧 Debugging Complete!');
console.log('\n💡 Next Steps:');
console.log('1. Run this script: node debug-certificates-issue.js');
console.log('2. Check if certificates are being passed to the right page section');
console.log('3. Verify frontend component is receiving the data correctly');
console.log('4. Test the React component rendering with console.log statements');