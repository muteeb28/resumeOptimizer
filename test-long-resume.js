const longResumeText = `NAVIN MISHRA
A1-203, Akshar Elementa, Wakad ,Pune - 411033
Email: mishra.navin@aol.com Phone: (M) +91 9225566589

PROFESSIONAL SUMMARY
Results-driven Program Manager with over 15 years of comprehensive experience in leading complex, cross-functional initiatives across diverse industries including technology, healthcare, and finance. Proven track record of successfully delivering multi-million dollar programs on time and within budget while driving organizational transformation and operational excellence. Expertise in strategic planning, stakeholder management, risk mitigation, and team leadership with a strong focus on continuous improvement and innovation.

PROFESSIONAL CONTOUR
Capgemini India , Pune (May 22 – June 25)
Program Manager
Key Deliverables:
✓ Define the overall programme scope, objectives, and success criteria in alignment with organisational goals 
✓ Develop and maintain programme roadmaps, timelines, and milestones to ensure effective execution
✓ Lead a portfolio of 8 strategic initiatives with combined budget of $15M
✓ Collaborate with C-level executives and senior leadership across multiple business units
✓ Implement agile methodologies resulting in 40% improvement in delivery timelines
✓ Establish governance frameworks and risk management processes
✓ Manage vendor relationships and strategic partnerships worth $8M annually
✓ Drive digital transformation initiatives impacting 5000+ employees

BLUECONCH TECHNOLOGIES, Pune (Sept'21– May 22)
Senior Program Manager
Key Deliverables:
✓ Manage a portfolio of complex initiatives that span one or multiple lines of business
✓ Full project life cycle ownership: successful project delivery will include full implementation
✓ Oversee 12 concurrent projects with budgets ranging from $500K to $3M each
✓ Lead cross-functional teams of 50+ members across 4 geographical locations
✓ Implement quality assurance processes reducing defect rates by 45%
✓ Establish PMO standards and best practices across the organization
✓ Conduct stakeholder management for 200+ internal and external stakeholders

TATA CONSULTANCY SERVICES, Mumbai (Jan'19 – Aug'21)
Senior Project Manager
Key Deliverables:
✓ Managed end-to-end delivery of enterprise software implementations
✓ Led teams of 25-30 professionals in complex system integrations
✓ Coordinated with global teams across US, UK, and Asia-Pacific regions
✓ Delivered 15 major projects with 98% on-time delivery rate
✓ Implemented DevOps practices reducing deployment time by 60%
✓ Established client relationships resulting in $5M in additional business
✓ Mentored 20+ junior project managers and team leads

INFOSYS LIMITED, Bangalore (Mar'16 – Dec'18)
Project Manager
Key Deliverables:
✓ Managed software development projects for Fortune 500 clients
✓ Coordinated with business analysts, developers, and QA teams
✓ Implemented project management best practices and methodologies
✓ Delivered projects worth $2M with 95% customer satisfaction rating
✓ Led digital transformation initiatives for banking and financial services clients
✓ Established quality gates and review processes improving code quality by 35%

WIPRO TECHNOLOGIES, Chennai (Jun'12 – Feb'16)
Senior Business Analyst / Project Coordinator
Key Deliverables:
✓ Analyzed business requirements and translated them into technical specifications
✓ Coordinated between business stakeholders and technical teams
✓ Managed project documentation and change management processes
✓ Facilitated workshops and requirement gathering sessions
✓ Developed comprehensive project plans and tracking mechanisms
✓ Supported project managers in delivery of 20+ projects

EDUCATION
Bachelor's Degree in Commerce from University of Mumbai in 2001
Master of Business Administration (MBA) - Project Management from Symbiosis International University, Pune (2010)
Post Graduate Certificate in Digital Transformation from Indian Institute of Management, Ahmedabad (2020)

SKILLS
Technical Skills: Project Management Software (MS Project, Jira, Asana), Agile Tools (Scrum, Kanban), Data Analysis (Excel, Power BI, Tableau), Database Management (SQL, Oracle), Cloud Platforms (AWS, Azure), DevOps Tools (Jenkins, Docker)

Management Skills: Project Management, Program Management, Strategic Planning, Business Analysis, Requirements Gathering, Cross-functional Team Leadership, Stakeholder Management, Process Improvement, Agile Methodologies, Risk Management, Budget Management, Vendor Management, Client Relationship Management, Quality Assurance, Documentation, Reporting, Training and Development, Change Management, Performance Monitoring, Compliance Management, Resource Planning, Timeline Management

CERTIFICATIONS
PMP (Project Management Professional) - Project Management Institute - 2015
Certified Scrum Master (CSM) - Scrum Alliance - 2018
PRINCE2 Foundation and Practitioner - AXELOS - 2019
Agile Certified Practitioner (PMI-ACP) - Project Management Institute - 2020
Six Sigma Green Belt - American Society for Quality - 2021
ITIL Foundation v4 - AXELOS - 2022
Certified SAFe Program Consultant (SPC) - Scaled Agile - 2023
AWS Certified Solutions Architect - Associate - Amazon Web Services - 2024

ACHIEVEMENTS AND AWARDS
Successfully managed 15+ cross-functional projects with budgets exceeding $2M each
Led digital transformation initiatives resulting in 25% improvement in operational efficiency
Reduced project delivery timelines by 30% through implementation of agile methodologies
Managed teams of 20+ members across multiple geographical locations
Implemented quality assurance processes that reduced defect rates by 40%
Established vendor management framework that reduced costs by 15%
Conducted training programs for 100+ team members on project management best practices
Received "Excellence in Project Management" award for three consecutive years (2020-2022)
Winner of "Innovation in Process Improvement" award at Capgemini India (2023)
Recognized as "Top Performer" for client satisfaction ratings above 95% (2019-2023)
Published 5 research papers on agile methodologies in international journals
Speaker at 10+ industry conferences on digital transformation and project management

PROFESSIONAL ASSOCIATIONS
Project Management Institute (PMI) - Member since 2015
Scrum Alliance - Certified Member since 2018
Association for Project Management (APM) - International Member
Society for Human Resource Management (SHRM) - Associate Member

LANGUAGES
English - Native/Bilingual Proficiency
Hindi - Native/Bilingual Proficiency  
Marathi - Native/Bilingual Proficiency
German - Intermediate Proficiency
French - Basic Conversational Level

PERSONAL INTERESTS
Technology Innovation and Emerging Trends Research
Leadership Development and Team Building Activities
Corporate Social Responsibility and Community Service
Marathon Running and Fitness Training
Travel and Cultural Exchange Programs`;

console.log('🧪 Testing Long Resume to Trigger Multi-Page Logic...\n');
console.log('📏 Resume length:', longResumeText.length, 'characters');

// Test the API call
const testLongResumeOptimization = async () => {
    try {
        const response = await fetch('http://localhost:3007/api/optimize-resume', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                targetRole: 'program-manager',
                fileData: longResumeText
            })
        });

        if (response.ok) {
            const result = await response.json();
            console.log('✅ API Response received successfully!');
            console.log('📊 Response structure:', Object.keys(result));
            const templates = result.data?.templates || [];
            console.log('📊 Templates generated:', templates.length);
            console.log('📋 Template names:', templates.map(t => t.name) || []);
            
            // Check if multi-page template was generated
            const multiPageTemplate = templates.find(t => 
                t.name?.includes('Multi-Page') || 
                t.content?.formatType === 'multi_page' ||
                t.content?.pageCount === 3
            );
            
            if (multiPageTemplate) {
                console.log('🎉 MULTI-PAGE TEMPLATE FOUND!');
                console.log('📝 Template name:', multiPageTemplate.name);
                console.log('👤 Name extracted:', multiPageTemplate.content?.name || 'NOT FOUND');
                console.log('📧 Email:', multiPageTemplate.content?.contact?.email || 'NOT FOUND');
                console.log('📱 Phone:', multiPageTemplate.content?.contact?.phone || 'NOT FOUND');
                console.log('📄 Page count:', multiPageTemplate.content?.pageCount || 'NOT FOUND');
                console.log('🔧 Format type:', multiPageTemplate.content?.formatType || 'NOT FOUND');
                console.log('📋 Multi-page config:', multiPageTemplate.content?.multiPageConfig ? 'PRESENT' : 'MISSING');
            } else {
                console.log('❌ NO MULTI-PAGE TEMPLATE FOUND');
                console.log('📋 Available templates:', templates.map(t => t.name) || []);
            }
        } else {
            console.error('❌ API request failed:', response.status, response.statusText);
        }
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
};

testLongResumeOptimization();