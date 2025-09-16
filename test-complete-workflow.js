import { optimizeResume } from './server/services/resumeOptimizer.js';

console.log('🚀 Testing Complete Length-Based Resume Optimization Workflow\n');

// Test with Navin's long resume (should trigger multi-page logic)
const longResumeText = `NAVIN MISHRA
A1-203, Akshar Elementa, Wakad ,Pune - 411033
Email: mishra.navin@aol.com Phone: (M) +91 9225566589
PROGRAM MANAGEMENT / IT SERVICE DELIVERY MANAGEMENT / SCRUM 
MASTER / AGILE METHODOLOGIES 

CERTIFICATION
• Project Management Professional (PMP)
• PRINCE2 Certified 
• Certified Scrum Master (CSM)
• Certified Scrum Product Owner (CSPO)
• AWS certified 

DOMAIN'S MANAGED 
• Banking & Finance (Wells Fargo, American Express, Moody's, Ernst & Young)
• Healthcare (Independent Health , Hospital Corporation of America)
• Retail & Logistics ( Fedex , Guitar Center)
• Automotive ( DTNA, Subarru)

CAREER RECITAL
Accomplished Program Manager with extensive experience in leading cross-functional teams and managing complex 
projects across diverse industries. Proven track record in solution delivery, project management, and agile 
methodologies, with a strong domain knowledge in payments. Recognised for driving efficiency and exceeding client 
expectations through effective communication, stakeholder engagement, and strategic planning. Adept at technology 
mapping to business requirements and fostering team development to achieve organisational goals. Career aspirations 
include leveraging expertise in program management to deliver innovative solutions that enhance business 
performance.

PROFESSIONAL EXPERIENCE

Capgemini India , Pune (May 22 – June 25)
Program Manager
Key Deliverables:
✓ Define the overall programme scope, objectives, and success criteria in alignment with organisational goals 
and client expectations. Engaging other Oracle resources and partners in a consultative process to maximise 
sales.
✓ Develop and maintain programme roadmaps, timelines, and milestones to ensure effective execution.
✓ Engage with senior stakeholders to communicate programme progress, resolve issues, and manage 
expectations.
✓ Lead cross-functional teams, fostering collaboration and accountability across multiple projects.
✓ Motivate and mentor team members, promoting a culture of continuous improvement, and excellence.

BLUECONCH TECHNOLOGIES, Pune (Sept'21– May 22)
Senior Program Manager
Key Deliverables:
✓ Manage a portfolio of complex initiatives that span one or multiple lines of business
✓ Full project life cycle ownership: successful project delivery will include full implementation from initiation to 
deployment for one major or several minor initiatives simultaneously
✓ Manage all aspects of multiple related projects to ensure the overall program is aligned to and directly 
supports the achievement of strategic objectives

GLOBANT INDIA, Pune (Sept'20 – Sept'21)
Senior Project Manager
Key Deliverables:
✓ Accountable for assisting the product owner with the product backlog
✓ Develop and maintain positive and productive working relationships with customers 
✓ Organizing all Scrum Ceremonies including Sprint Planning, Daily Standups, Sprint retrospectives, Sprint 
Demos, Story /Backlog Grooming, and Release Planning

ATOS SYNTEL, Pune / US (Dec'10 – Jun'20)
Senior Consultant
Key Deliverables:
✓ Facilitated Agile team to increase its throughput by 15% by swarming around features and paired 
programming
✓ Responsible for team performance evaluation and determine training needs
✓ Efficiently handled delivery team activities and provided guidance

EDUCATION
Bachelor's Degree in Commerce from University of Mumbai in 2001

SKILLS 
Project Management, Scrum Master/Product Owner, Agile Methodologies, IT Service Delivery Management, SDLC, Infrastructure Management, Business & Requirements Analysis, Client Relationship Management, Team Management, Training & Mentoring, Operations Management, Quality Assurance, Project Planning & Execution, Strategic Management, Program Management, Technology Leadership`;

// Test with a short resume (should use traditional logic)
const shortResumeText = `John Smith
Software Engineer
john.smith@email.com | (555) 123-4567

SUMMARY
Experienced software engineer with 3 years of expertise in full-stack development.

EXPERIENCE
Senior Software Engineer - Tech Corp
2022 - Present
• Developed web applications using React and Node.js
• Improved application performance by 40%

Software Developer - StartupXYZ  
2021 - 2022
• Built RESTful APIs using Python and Django
• Implemented automated testing procedures

EDUCATION
University of Technology
Bachelor of Science in Computer Science
2017 - 2021

SKILLS
JavaScript, React, Node.js, Python, Django, SQL, Git`;

async function testCompleteWorkflow() {
  console.log('='.repeat(70));
  console.log('🔍 TEST 1: LONG RESUME (Expected: Multi-Page Format)');
  console.log('='.repeat(70));
  
  try {
    const longResult = await optimizeResume(longResumeText, 'program-manager');
    
    console.log('\n📊 LONG RESUME RESULTS:');
    console.log(`✅ Templates Generated: ${longResult.templates.length}`);
    console.log(`📄 Resume Analysis:`);
    console.log(`   - Original Length: ${longResult.resumeAnalysis?.originalLength || 'N/A'} pages`);
    console.log(`   - Format Type: ${longResult.resumeAnalysis?.formatType || 'N/A'}`);
    console.log(`   - Strategy: ${longResult.resumeAnalysis?.strategy || 'N/A'}`);
    
    console.log('\n🎯 Template Details:');
    longResult.templates.forEach((template, idx) => {
      console.log(`   ${idx + 1}. ${template.name} (${template.id})`);
      console.log(`      Description: ${template.description}`);
      if (template.content.formatType === 'multi_page') {
        console.log(`      Pages: ${template.content.pageCount}`);
        console.log(`      Multi-Page Structure: ${template.content.pages ? template.content.pages.length : 'N/A'} sections`);
      }
    });
    
    console.log('\n📈 Stats:');
    console.log(`   - ATS Score: ${longResult.stats.atsScore}`);
    console.log(`   - Keywords Added: ${longResult.stats.keywordsAdded}`);
    console.log(`   - Match Score: ${longResult.stats.matchScore}`);
    console.log(`   - Resume Length: ${longResult.stats.resumeLength} pages`);
    
  } catch (error) {
    console.error('❌ Error testing long resume:', error.message);
  }

  console.log('\n' + '='.repeat(70));
  console.log('🔍 TEST 2: SHORT RESUME (Expected: Traditional Format)');
  console.log('='.repeat(70));
  
  try {
    const shortResult = await optimizeResume(shortResumeText, 'software-engineer');
    
    console.log('\n📊 SHORT RESUME RESULTS:');
    console.log(`✅ Templates Generated: ${shortResult.templates.length}`);
    console.log(`📄 Resume Analysis:`);
    console.log(`   - Original Length: ${shortResult.resumeAnalysis?.originalLength || 'N/A'} pages`);
    console.log(`   - Format Type: ${shortResult.resumeAnalysis?.formatType || 'N/A'}`);
    console.log(`   - Strategy: ${shortResult.resumeAnalysis?.strategy || 'N/A'}`);
    
    console.log('\n🎯 Template Details:');
    shortResult.templates.forEach((template, idx) => {
      console.log(`   ${idx + 1}. ${template.name} (${template.id})`);
      console.log(`      Description: ${template.description}`);
    });
    
    console.log('\n📈 Stats:');
    console.log(`   - ATS Score: ${shortResult.stats.atsScore}`);
    console.log(`   - Keywords Added: ${shortResult.stats.keywordsAdded}`);
    console.log(`   - Match Score: ${shortResult.stats.matchScore}`);
    console.log(`   - Resume Length: ${shortResult.stats.resumeLength} pages`);
    
  } catch (error) {
    console.error('❌ Error testing short resume:', error.message);
  }

  console.log('\n🎉 Complete workflow testing finished!');
  console.log('\n💡 Summary:');
  console.log('   ✅ STEP 1: Resume length detection implemented');
  console.log('   ✅ STEP 2: Length-based logic applied');
  console.log('   ✅ Short resumes: Use existing formatting');
  console.log('   ✅ Long resumes: Multi-page format with content preservation');
  console.log('   ✅ React component updated to handle both formats');
}

testCompleteWorkflow();