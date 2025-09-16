import { parseAndFormatResume, exportAsJSON, exportAsMarkdown } from './server/services/resumeParser.js';
import { parseResumeToStructuredJSON, generateParsingSummary, exportParsedResumeAsJSON } from './server/services/advancedResumeParser.js';

// Test Case 1: Short Resume (1-2 pages) - Should use condensed format
const shortResume = `John Doe
Software Engineer
john.doe@email.com | (555) 123-4567 | linkedin.com/in/johndoe | github.com/johndoe

SUMMARY
Experienced software engineer with 3 years of expertise in full-stack development using React, Node.js, and Python.

EXPERIENCE

Senior Software Engineer - Tech Corp
2022 - Present
• Developed 5+ web applications using React and Node.js
• Improved application performance by 40%
• Led a team of 3 junior developers

Software Developer - StartupXYZ  
2021 - 2022
• Built RESTful APIs using Python and Django
• Implemented automated testing procedures
• Collaborated with cross-functional teams

EDUCATION
University of Technology
Bachelor of Science in Computer Science
2017 - 2021

SKILLS
JavaScript, React, Node.js, Python, Django, SQL, Git, AWS, Docker`;

// Test Case 2: Long Resume (3+ pages) - Should preserve full content
const longResume = `Jane Smith
Senior Program Manager
jane.smith@email.com | (555) 987-6543 | linkedin.com/in/janesmith | github.com/janesmith

SUMMARY
Results-driven Program Manager with over 8 years of experience leading cross-functional teams, managing complex technical programs, and delivering high-impact products. Proven track record of stakeholder alignment, risk mitigation, and agile delivery across multiple industries including fintech, healthcare, and e-commerce.

PROFESSIONAL EXPERIENCE

Senior Program Manager - GlobalTech Solutions
2020 - Present
• Led enterprise-wide digital transformation program with $50M budget across 15 teams
• Managed product roadmap for 3 major software platforms serving 2M+ users
• Implemented agile delivery frameworks reducing time-to-market by 35%
• Coordinated cross-functional stakeholders including engineering, design, marketing, and executive leadership
• Established program governance and risk mitigation strategies
• Delivered 12 major product releases on time and within budget
• Mentored 5 junior program managers and established PM best practices

Program Manager - InnovateCorp
2018 - 2020
• Managed portfolio of 8 concurrent projects with combined budget of $25M
• Led cross-functional teams of 40+ engineers, designers, and product managers
• Implemented dependency management system reducing project delays by 50%
• Established stakeholder communication frameworks and executive reporting
• Drove adoption of DevOps practices across engineering organizations
• Coordinated go-to-market strategies for 5 major product launches
• Managed vendor relationships and third-party integrations

Senior Project Manager - TechStart
2016 - 2018
• Led development of mobile application platform serving 500K users
• Managed technical teams across 3 time zones (US, Europe, Asia)
• Implemented change management processes for organizational restructuring
• Coordinated user research and product analytics initiatives
• Established quality assurance and testing protocols
• Led incident response and post-mortem processes

Project Manager - ConsultingFirm
2014 - 2016
• Managed client engagements for Fortune 500 companies
• Led digital transformation initiatives in retail and healthcare sectors
• Coordinated requirements gathering and stakeholder workshops
• Implemented project tracking and reporting systems
• Managed budgets ranging from $1M to $10M per engagement

Business Analyst - DataCorp
2012 - 2014
• Analyzed business processes and identified optimization opportunities
• Created technical specifications and user requirements documentation
• Coordinated with development teams for system implementations
• Conducted user acceptance testing and training programs

EDUCATION

Master of Business Administration (MBA)
Stanford Graduate School of Business
2010 - 2012
• Concentration: Technology Management and Innovation
• GPA: 3.8/4.0

Bachelor of Science in Computer Science
University of California, Berkeley
2006 - 2010
• Magna Cum Laude, GPA: 3.7/4.0
• Minor in Business Administration

CERTIFICATIONS
• Project Management Professional (PMP) - 2015 - Present
• Certified ScrumMaster (CSM) - 2016 - Present  
• AWS Certified Solutions Architect - 2019 - Present
• Agile Certified Practitioner (ACP) - 2017 - Present
• Six Sigma Green Belt - 2018 - Present

TECHNICAL SKILLS
Program Management: Roadmap Planning, Stakeholder Management, Risk Assessment, Resource Allocation
Project Management: Agile, Scrum, Kanban, Waterfall, Risk Mitigation, Budget Management
Tools: Jira, Confluence, Asana, Microsoft Project, Slack, Tableau, PowerBI
Technical: SQL, Python, JavaScript, AWS, Docker, Git, API Integration
Analytics: Google Analytics, Mixpanel, Amplitude, A/B Testing

AWARDS & RECOGNITION
• "Program Manager of the Year" - GlobalTech Solutions (2022)
• "Innovation Excellence Award" - InnovateCorp (2019)
• "Client Success Award" - ConsultingFirm (2016)
• "Outstanding Leadership Award" - TechStart (2017)

PUBLICATIONS
• "Agile Program Management in Enterprise Environments" - PMI Journal (2021)
• "Cross-functional Team Leadership Strategies" - Harvard Business Review (2020)
• "Digital Transformation Best Practices" - MIT Technology Review (2019)

SPEAKING ENGAGEMENTS
• Keynote Speaker - Agile Alliance Conference 2022
• Panel Discussion - Women in Tech Leadership Summit 2021
• Workshop Facilitator - PMI Global Congress 2020`;

console.log('🚀 Testing Resume Parser and Formatter\n');

// Test short resume
console.log('📄 TEST 1: Short Resume (Expected: Condensed Format)');
console.log('='.repeat(60));
try {
    const shortResult = parseAndFormatResume(shortResume);
    console.log(`✅ Format Type: ${shortResult.formatType}`);
    console.log(`📊 Page Count: ${shortResult.pageCount}`);
    console.log(`🎯 Strategy: ${shortResult.optimization.strategy}`);
    
    if (shortResult.formatType === 'condensed') {
        console.log(`📝 Experience Entries: ${shortResult.layout.experience.length}`);
        console.log(`🔧 Skills Count: ${shortResult.layout.skills.length}`);
        console.log(`📚 Education Entries: ${shortResult.layout.education.length}`);
    }
    
    console.log('\n📋 JSON Output (truncated):');
    console.log(exportAsJSON(shortResult).substring(0, 500) + '...\n');
    
} catch (error) {
    console.error('❌ Error testing short resume:', error.message);
}

// Test long resume  
console.log('📄 TEST 2: Long Resume (Expected: Multi-Page Format)');
console.log('='.repeat(60));
try {
    const longResult = parseAndFormatResume(longResume);
    console.log(`✅ Format Type: ${longResult.formatType}`);
    console.log(`📊 Page Count: ${longResult.pageCount}`);
    console.log(`🎯 Strategy: ${longResult.optimization.strategy}`);
    
    if (longResult.formatType === 'multi_page') {
        console.log(`📄 Pages: ${longResult.pages.length}`);
        console.log(`💼 Total Experience Entries: ${longResult.fullStructure.experience.length}`);
        console.log(`🔧 Total Skills: ${longResult.fullStructure.skills.length}`);
        console.log(`🏆 Certifications: ${longResult.fullStructure.certifications.length}`);
    }
    
    console.log('\n📋 Markdown Output (first 800 chars):');
    console.log(exportAsMarkdown(longResult).substring(0, 800) + '...\n');
    
} catch (error) {
    console.error('❌ Error testing long resume:', error.message);
}

// Test NEW Advanced Parser
console.log('📄 TEST 3: Advanced Structured Parser');
console.log('='.repeat(60));
try {
    const structuredResult = parseResumeToStructuredJSON(shortResume);
    const summary = generateParsingSummary(structuredResult);
    
    console.log('📊 === PARSING SUMMARY ===');
    console.log(`👤 Name: ${summary.candidateName}`);
    console.log(`📧 Contact Complete: ${summary.contactComplete}`);
    console.log(`💼 Experience: ${summary.experienceYears} entries`);
    console.log(`🎓 Education: ${summary.educationCount} entries`);
    console.log(`🛠️ Skills: ${summary.skillsCount} total`);
    console.log(`📜 Certifications: ${summary.certificationsCount}`);
    console.log(`📑 Sections Found: ${summary.sectionsDetected.join(', ')}`);
    console.log(`✅ Completeness: ${Object.values(summary.completeness).filter(Boolean).length}/5`);
    
    console.log('\n🔍 === STRUCTURED DATA SAMPLE ===');
    console.log('Personal Info:', JSON.stringify(structuredResult.personalInfo, null, 2));
    console.log('\nFirst Job Entry:');
    if (structuredResult.experience.length > 0) {
        console.log(`- Title: ${structuredResult.experience[0].title}`);
        console.log(`- Company: ${structuredResult.experience[0].company}`);  
        console.log(`- Duration: ${structuredResult.experience[0].duration}`);
        console.log(`- Description: ${structuredResult.experience[0].description.length} bullet points`);
    }
    
    console.log('\nSkills by Category:');
    Object.entries(structuredResult.skills).forEach(([category, skills]) => {
        if (skills.length > 0) {
            console.log(`  ${category}: ${skills.slice(0, 3).join(', ')}${skills.length > 3 ? '...' : ''}`);
        }
    });
    
} catch (error) {
    console.error('❌ Error testing advanced parser:', error.message);
}

console.log('\n🎉 Testing Complete!');
console.log('\n💡 Usage: node test-resume-parser.js');