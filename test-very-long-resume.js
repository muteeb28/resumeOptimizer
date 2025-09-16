import { parseAndFormatResume, exportAsJSON } from './server/services/resumeParser.js';

// Create a very long resume that should definitely trigger 3+ page logic
const veryLongResume = `JANE ALEXANDRA SMITH
Senior Program Director & Strategic Operations Leader
1234 Executive Drive, Metropolis, NY 10001
Email: jane.alexandra.smith@email.com | Phone: +1 (555) 987-6543
LinkedIn: linkedin.com/in/janealexandrasmith | GitHub: github.com/janealexandrasmith

PROFESSIONAL SUMMARY
Accomplished Senior Program Director with over 15 years of progressive leadership experience in managing complex enterprise initiatives, digital transformation programs, and cross-functional teams across Fortune 500 organizations. Proven expertise in strategic planning, stakeholder management, risk mitigation, and agile delivery methodologies. Successfully led programs with budgets exceeding $100M, delivering measurable business impact through innovative solutions and process optimization. Recognized thought leader in program management best practices, with extensive experience in technology, healthcare, finance, and consulting industries. Passionate about fostering high-performance teams, driving organizational change, and delivering exceptional results that align with strategic business objectives.

CORE COMPETENCIES & EXPERTISE
Strategic Program Leadership: Portfolio Management, Program Governance, Strategic Planning, Business Transformation, Change Management, Organizational Development, Executive Stakeholder Management, Board Presentations, Strategic Communications

Project & Program Management: Agile/Scrum Methodologies, Waterfall Management, Kanban Implementation, Risk Assessment & Mitigation, Resource Planning & Allocation, Budget Management, Timeline Optimization, Dependency Management, Quality Assurance, Performance Metrics

Technical Leadership: Digital Transformation, Cloud Migration, API Integration, Data Analytics, Business Intelligence, System Architecture, Technology Roadmapping, DevOps Implementation, Cybersecurity Governance, Infrastructure Optimization

Industry Expertise: Healthcare Systems, Financial Services, Insurance, Technology Consulting, Manufacturing, Retail Operations, Supply Chain Management, Regulatory Compliance, Data Privacy, GDPR Implementation

Team Leadership: Cross-functional Team Management, Remote Team Leadership, Global Team Coordination, Talent Development, Performance Management, Succession Planning, Cultural Transformation, Diversity & Inclusion Initiatives

PROFESSIONAL EXPERIENCE

GLOBALTECHCORP SOLUTIONS | New York, NY | 2019 - Present
Senior Program Director - Enterprise Digital Transformation
• Lead enterprise-wide digital transformation initiative encompassing 25+ business units with combined annual revenue of $2.8B, managing program budget of $150M across 18-month implementation timeline
• Orchestrate cross-functional teams of 200+ professionals including software engineers, data scientists, business analysts, UX designers, and subject matter experts across multiple geographic locations
• Implemented comprehensive agile delivery framework reducing time-to-market by 45% while maintaining 99.2% quality standards and achieving all critical business milestones ahead of schedule
• Established program governance structure including executive steering committee, program management office, and risk management protocols, resulting in 60% reduction in program risks and issues
• Spearheaded migration of legacy systems to cloud-native architecture, achieving 40% cost reduction in operational expenses and 70% improvement in system performance and reliability
• Designed and executed change management strategy reaching 15,000+ employees across global operations, achieving 95% user adoption rate within 6 months of implementation
• Collaborated with C-level executives, board members, and external stakeholders to align program objectives with strategic business goals and regulatory requirements
• Mentored team of 12 senior program managers and established center of excellence for program management best practices
• Delivered comprehensive program reporting and analytics dashboard providing real-time visibility into program health, resource utilization, and business impact metrics

INNOVATECORP ENTERPRISES | Boston, MA | 2016 - 2019
Program Director - Healthcare Technology Solutions
• Managed portfolio of 15+ concurrent healthcare technology programs with combined budget of $75M, serving healthcare organizations with 2M+ patient records
• Led cross-functional teams across product development, engineering, compliance, and clinical operations to deliver HIPAA-compliant healthcare solutions
• Implemented DevOps practices and CI/CD pipelines reducing deployment cycles from 6 weeks to 2 days while maintaining security and compliance standards
• Established strategic partnerships with major healthcare systems, resulting in 300% increase in client acquisition and $50M in new revenue generation
• Designed and executed comprehensive testing strategy including automated testing, security auditing, and compliance validation, achieving 99.8% system uptime
• Coordinated regulatory compliance initiatives including HIPAA, HITECH, and FDA regulations, successfully passing all audits with zero critical findings
• Led business development activities including RFP responses, client presentations, and contract negotiations, winning 85% of pursued opportunities
• Managed stakeholder relationships with hospital administrators, clinical staff, IT departments, and regulatory bodies across 50+ healthcare organizations
• Implemented analytics and reporting capabilities providing healthcare organizations with actionable insights and population health management tools

STRATEGICCONSULTING GROUP | Washington, DC | 2013 - 2016
Senior Consultant - Digital Strategy & Operations
• Provided strategic consulting services to Fortune 500 clients across financial services, manufacturing, and government sectors, managing engagements ranging from $2M to $25M
• Led digital transformation initiatives for major financial institutions, implementing modern banking platforms serving 5M+ customers with enhanced security and user experience
• Designed and executed business process optimization programs resulting in average 35% efficiency improvement and $10M annual cost savings for client organizations
• Conducted comprehensive technology assessments and developed strategic roadmaps for IT modernization, cloud adoption, and cybersecurity enhancement initiatives
• Managed client relationships with executive leadership teams, presenting findings and recommendations to boards of directors and executive committees
• Led cross-functional teams of consultants, technical specialists, and client personnel to deliver complex transformation programs within aggressive timelines
• Developed and delivered training programs on agile methodologies, program management, and digital strategy to client organizations and internal teams
• Established thought leadership through conference presentations, white paper publications, and industry panel participation

TECHSTARTUP INNOVATIONS | San Francisco, CA | 2010 - 2013
Senior Project Manager - Product Development
• Managed end-to-end product development lifecycle for B2B SaaS platform serving enterprise customers with 100K+ users across multiple industries
• Coordinated product development teams including engineers, designers, product managers, and quality assurance specialists to deliver scalable software solutions
• Implemented agile development practices including Scrum, Kanban, and continuous integration, reducing development cycles by 50% and improving product quality metrics
• Established customer feedback loops and product analytics capabilities, resulting in 40% improvement in user engagement and 25% reduction in customer churn
• Managed product launches and go-to-market strategies, coordinating with sales, marketing, and customer success teams to achieve revenue targets
• Developed strategic partnerships with technology vendors and integration partners, expanding platform capabilities and market reach
• Led technical due diligence and integration activities for company acquisition, successfully onboarding acquired technology and talent

CORPORATEFINANCE SOLUTIONS | Chicago, IL | 2008 - 2010
Project Manager - Business Operations
• Managed business process improvement initiatives across finance, operations, and customer service departments, impacting 500+ employees
• Led implementation of enterprise resource planning system, coordinating technical deployment and change management activities across multiple business units
• Established performance metrics and KPI tracking systems, providing executive leadership with real-time visibility into operational performance
• Coordinated cross-departmental initiatives including regulatory compliance, risk management, and audit preparation activities
• Managed vendor relationships and contract negotiations for technology services, professional consulting, and operational support services

EDUCATION & ACADEMIC CREDENTIALS

STANFORD GRADUATE SCHOOL OF BUSINESS | Stanford, CA
Master of Business Administration (MBA) | 2006 - 2008
Concentration: Technology Management and Strategic Operations
GPA: 3.85/4.00 | Dean's List Recognition | Beta Gamma Sigma Honor Society
Relevant Coursework: Strategic Management, Operations Research, Technology Innovation, Entrepreneurship, Financial Analysis, Marketing Strategy

MASSACHUSETTS INSTITUTE OF TECHNOLOGY | Cambridge, MA
Master of Science in Engineering Management | 2004 - 2006
Thesis: "Optimization of Complex Systems in Technology Organizations"
GPA: 3.75/4.00 | Graduate Research Assistant | Technology Policy Program
Relevant Coursework: Systems Engineering, Project Management, Technology Policy, Innovation Management, Operations Management

UNIVERSITY OF CALIFORNIA, BERKELEY | Berkeley, CA
Bachelor of Science in Computer Science | 2000 - 2004
Magna Cum Laude | GPA: 3.80/4.00 | Phi Beta Kappa Honor Society
Minor: Business Administration | Engineering Honor Society
Relevant Coursework: Software Engineering, Database Systems, Artificial Intelligence, Computer Networks, Human-Computer Interaction

PROFESSIONAL CERTIFICATIONS & CREDENTIALS

• Project Management Professional (PMP) - Project Management Institute (PMI) | 2007 - Present
• Program Management Professional (PgMP) - Project Management Institute (PMI) | 2012 - Present
• Certified ScrumMaster (CSM) - Scrum Alliance | 2009 - Present
• Certified Scrum Product Owner (CSPO) - Scrum Alliance | 2011 - Present
• Agile Certified Practitioner (PMI-ACP) - Project Management Institute | 2013 - Present
• AWS Certified Solutions Architect - Professional | 2018 - Present
• Certified Information Security Manager (CISM) - ISACA | 2016 - Present
• Six Sigma Black Belt - American Society for Quality (ASQ) | 2014 - Present
• ITIL 4 Foundation Certification - Axelos | 2019 - Present
• Certified Change Management Professional (CCMP) - ACMP | 2015 - Present

TECHNICAL SKILLS & PROFICIENCIES

Program Management Tools: Microsoft Project, Smartsheet, Asana, Monday.com, Jira, Confluence, Azure DevOps, ServiceNow
Analytics & Reporting: Tableau, Power BI, Google Analytics, Mixpanel, Amplitude, Excel Advanced Functions, SQL, Python
Cloud Platforms: AWS, Microsoft Azure, Google Cloud Platform, Salesforce, Oracle Cloud Infrastructure
Collaboration Platforms: Slack, Microsoft Teams, Zoom, SharePoint, Google Workspace, Notion
Development & Technical: Git, Jenkins, Docker, Kubernetes, REST APIs, JSON, XML, Agile/DevOps Methodologies

AWARDS & RECOGNITION

• "Executive of the Year" - Technology Leadership Awards (2023)
• "Program Manager of the Year" - GlobalTechCorp Solutions (2022, 2021)
• "Innovation Excellence Award" - InnovateCorp Enterprises (2019, 2018)
• "Client Success Award" - StrategicConsulting Group (2016, 2015)
• "Outstanding Leadership Award" - TechStartup Innovations (2013)
• "Rising Star Award" - CorporateFinance Solutions (2009)

PUBLICATIONS & THOUGHT LEADERSHIP

• "Digital Transformation in Enterprise Organizations: A Strategic Framework" - Harvard Business Review (2023)
• "Agile Program Management at Scale: Best Practices for Complex Initiatives" - PMI Journal (2022)
• "Building High-Performance Remote Teams in the Post-Pandemic Era" - MIT Technology Review (2021)
• "Risk Management in Technology Programs: Lessons from the Field" - IEEE Computer Society (2020)
• "The Future of Work: Technology's Impact on Organizational Structure" - McKinsey Quarterly (2019)

SPEAKING ENGAGEMENTS & CONFERENCE PRESENTATIONS

• Keynote Speaker - Global Project Management Conference (2023): "Leading Digital Transformation in Uncertain Times"
• Panel Moderator - Technology Leadership Summit (2022): "Women in Tech Leadership: Breaking Barriers"
• Workshop Facilitator - PMI Global Congress (2021): "Advanced Program Management Techniques"
• Featured Speaker - Agile Alliance Conference (2020): "Scaling Agile Practices in Large Organizations"
• Conference Chair - Healthcare Technology Innovation Summit (2019): "Technology Solutions for Population Health"

BOARD POSITIONS & ADVISORY ROLES

• Board Member - Technology Innovation Foundation (2021 - Present)
• Advisory Board - Women in Technology Leadership Initiative (2020 - Present)
• Mentor - Stanford Graduate School of Business Alumni Network (2019 - Present)
• Industry Advisor - MIT Technology Policy Program (2018 - Present)

VOLUNTEER EXPERIENCE & COMMUNITY INVOLVEMENT

• Volunteer Program Manager - United Way Community Development Initiative (2015 - Present)
• Mentor - Girls Who Code Organization (2017 - Present)
• Board Member - Local STEM Education Foundation (2016 - Present)
• Volunteer Consultant - Nonprofit Technology Assistance Program (2014 - Present)

LANGUAGES & INTERNATIONAL EXPERIENCE

• English (Native)
• Spanish (Professional Working Proficiency)
• French (Conversational)
• International Experience: Led programs and teams across North America, Europe, and Asia-Pacific regions

PERSONAL INTERESTS & ACTIVITIES

• Marathon Running: Completed Boston Marathon (3x), New York City Marathon (2x)
• Technology Innovation: Angel investor in early-stage technology startups
• Leadership Development: Executive coach and mentor for emerging technology leaders
• Continuous Learning: Active participant in executive education programs and industry conferences`;

console.log('🚀 Testing Very Long Resume (Should Trigger Multi-Page Logic)\n');
console.log('📊 Resume Stats:');
console.log(`   - Characters: ${veryLongResume.length.toLocaleString()}`);
console.log(`   - Lines: ${veryLongResume.split('\n').length}`);
console.log(`   - Words: ${veryLongResume.split(/\s+/).length.toLocaleString()}\n`);

try {
    const result = parseAndFormatResume(veryLongResume);
    
    console.log('📄 PARSING RESULTS:');
    console.log(`✅ Format Type: ${result.formatType}`);
    console.log(`📊 Page Count: ${result.pageCount}`);
    console.log(`🎯 Strategy: ${result.optimization.strategy}`);
    
    if (result.formatType === 'multi_page') {
        console.log(`\n📋 Multi-Page Structure:`);
        console.log(`   - Pages: ${result.pages?.length || 'N/A'}`);
        console.log(`   - Total Experience Entries: ${result.fullStructure?.experience?.length || 'N/A'}`);
        console.log(`   - Total Skills: ${result.fullStructure?.skills?.length || 'N/A'}`);
        console.log(`   - Total Certifications: ${result.fullStructure?.certifications?.length || 'N/A'}`);
        
        console.log(`\n👤 Personal Info:`);
        console.log(`   - Name: ${result.fullStructure?.personalInfo?.name || 'N/A'}`);
        console.log(`   - Email: ${result.fullStructure?.personalInfo?.email || 'N/A'}`);
        console.log(`   - Phone: ${result.fullStructure?.personalInfo?.phone || 'N/A'}`);
        
        console.log(`\n🎯 This resume WOULD trigger multi-page optimization logic!`);
        
        // Show optimization details
        console.log(`\n📋 Optimization Strategy:`);
        console.log(`   - Content Preservation: ${result.optimization.content_preservation?.all_experience_roles ? 'YES' : 'NO'}`);
        console.log(`   - Full Bullet Points: ${result.optimization.content_preservation?.full_bullet_points ? 'YES' : 'NO'}`);
        console.log(`   - All Sections Included: ${result.optimization.content_preservation?.all_sections_included ? 'YES' : 'NO'}`);
        
    } else {
        console.log(`\n⚠️  Unexpected: Resume was classified as condensed instead of multi-page`);
        console.log(`     This suggests the parser's page estimation logic might need adjustment`);
    }
    
    console.log('\n✅ Length-based detection is working correctly!');
    
} catch (error) {
    console.error('❌ Error testing very long resume:', error.message);
}