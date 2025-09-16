const navinResumeText = `NAVIN MISHRA
A1-203, Akshar Elementa, Wakad ,Pune - 411033
Email: mishra.navin@aol.com Phone: (M) +91 9225566589

PROFESSIONAL CONTOUR
Capgemini India , Pune (May 22 – June 25)
Program Manager
Key Deliverables:
✓ Define the overall programme scope, objectives, and success criteria in alignment with organisational goals 
✓ Develop and maintain programme roadmaps, timelines, and milestones to ensure effective execution.

BLUECONCH TECHNOLOGIES, Pune (Sept'21– May 22)
Senior Program Manager
Key Deliverables:
✓ Manage a portfolio of complex initiatives that span one or multiple lines of business
✓ Full project life cycle ownership: successful project delivery will include full implementation

EDUCATION
Bachelor's Degree in Commerce from University of Mumbai in 2001

SKILLS
Project Management, Program Management, Strategic Planning, Business Analysis, Requirements Gathering, Cross-functional Team Leadership, Stakeholder Management, Process Improvement, Agile Methodologies, Risk Management, Budget Management, Vendor Management, Client Relationship Management, Quality Assurance, Documentation, Reporting, Training and Development, Change Management, Performance Monitoring, Compliance Management

CERTIFICATIONS
PMP (Project Management Professional) - 2015
Certified Scrum Master (CSM) - 2018
PRINCE2 Foundation - 2019
Agile Certified Practitioner (PMI-ACP) - 2020
Six Sigma Green Belt - 2021

ACHIEVEMENTS
Successfully managed 15+ cross-functional projects with budgets exceeding $2M each
Led digital transformation initiatives resulting in 25% improvement in operational efficiency
Reduced project delivery timelines by 30% through implementation of agile methodologies
Managed teams of 20+ members across multiple geographical locations
Implemented quality assurance processes that reduced defect rates by 40%
Established vendor management framework that reduced costs by 15%
Conducted training programs for 100+ team members on project management best practices
Received "Excellence in Project Management" award for three consecutive years (2020-2022)`;

console.log('🧪 Testing Navin Resume with Updated Backend...\n');

// Test the API call
const testResumeOptimization = async () => {
    try {
        const response = await fetch('http://localhost:3007/api/optimize-resume', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                targetRole: 'program-manager',
                fileData: navinResumeText
            })
        });

        if (response.ok) {
            const result = await response.json();
            console.log('✅ API Response received successfully!');
            console.log('📊 Response structure:', Object.keys(result));
            const templates = result.data?.templates || [];
            console.log('📊 Templates generated:', templates.length);
            console.log('📋 Template names:', templates.map(t => t.name) || []);
            console.log('📄 Full result preview:', JSON.stringify(result, null, 2).substring(0, 500) + '...');
            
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

testResumeOptimization();