import fetch from 'node-fetch';

// Test with Navin's long resume to verify bypass removal
const navinsResume = `NAVIN MISHRA  A1 - 203, Akshar Elementa, Wakad ,Pune   -   411033  Email:   mishra.navin@aol.com   Phone: (M)   +91   9225566589  PROGRAM MANAGEMENT / IT SERVICE DELIVERY MANAGEMENT / SCRUM  MASTER / AGILE METHODOLOGIES  C ERTIFICATION  •   Project Management Professional (PMP)  •   PRINCE2 Certified  •   Certified Scrum Master   (CSM)  •   Certified Scrum Product Owner (CSPO)  •   AWS certified  D OMAIN ' S   M ANAGED  •   Banking & Finance   (Wells Fargo, American Express, Moody's, Ernst & Young)  •   Healthcare   (Independent Health , Hospital Corporation of America )  •   Retail & Logistics   ( Fedex   , Guitar Center)  •   Automotive   ( DTNA, Subarru)  C AREER   R ECITAL  Accomplished Program Manager with extensive experience in leading cross - functional teams and managing complex  projects across diverse industries. Proven track record in solution delivery, project management, and agile  methodologies, with a strong domain kn owledge in payments. Recognised for driving efficiency and exceeding client  expectations through effective communication, stakeholder engagement, and strategic planning. Adept at technology  mapping to business requirements and fostering team development to   achieve organisational goals. Career aspirations  include leveraging expertise in program management to deliver innovative solutions that enhance business  performance.  S KILLS  Project Management  Scrum Master /Product Owner  Agile Methodologies  IT Service Delivery Management  SDLC  Infrastructure Management  Business & Requirements Analysis  Client Relationship Management  Team Management  Training &   Mentoring  Operations Management  Quality Assurance  Project Planning & Execution  Strategic Management  Program Management  Technology Leadership  P ROFILE   A T   A   G LANCE  ✓   Experience in all aspects of   Program/ Project Management from requirement gathering; project planning,  business research,   execution, monitoring, scheduling and estimation of medium to large sized projects  involving complex business solutions  ✓   Accountable for the end - to - end delivery of programs and projects to meet client needs  ✓   Capable of managing clients for entire business practices and procedures; expertise in analyzing client's  business and requirements, suggesting and implementing processes to deliver high quality business solutions  and recommendations  ✓   Demonstrate in - depth understanding and big - picture vision of key projects, with proven adeptness in  managing all facets of project life cycle development  ✓   Decisive and direct in managing cross - functional teams toward achievement of company objectives  ✓   Exhibit strong ability to identify primary success factors and carry out strategic decisions to ensure both short -  and long - term positive impacts  ✓   Effective problem solver, motivator, and leader; able to design innovative solutions, facilitate strategic projects  and initiatives, and centralize customer interaction to deliver optimal results  ✓   Proven track record of efficiently determining and meeting client needs, crucial in amplifying competence,  reducing needs for re - engineering, achieving operational efficiency, and surpassing company goals.✓   Around 10 years of International experience in US / Belgium / Indonesia  P ROFESSIONAL   C ONTOUR  Capgemini India , Pune   (May 22   –   June 25)  Program Manager  Key Deliverables:  ✓   Define the overall programme scope, objectives, and success criteria in alignment with organisational goals  and client expectations. Engaging other Oracle resources and partners in a consultative process to maximise  sales.  ✓   Develop and maintain programme roadmaps, timelines, and milestones to ensure effective execution.  ✓   Engage   with senior stakeholders to   communicate   programme   progress, resolve   issues,   and manage  expectations.  ✓   Lead cross - functional teams, fostering collaboration and accountability across multiple projects.  ✓   Motivate and mentor team members, promoting a culture of continuous improvement, and excellence.  BLUECONCH TECHNOLOGIES, Pune   (Sept'21 –   May 22 )  Senior Program Manager  Key Deliverables:  ✓   Manage a portfolio of complex initiatives that span one or multiple lines of business  ✓   Full project life cycle ownership: successful project delivery will include full   implementation from initiation to  deployment for one major or several minor initiatives simultaneously  ✓   Manage all aspects of multiple related projects to ensure the overall program is aligned to and directly  supports the achievement of strategic objectives  ✓   Report on project success criteria results, metrics, test and deployment management activities  ✓   Prepare estimates and detailed project plan for all phases of the project  ✓   Procure adequate resources to achieve project objectives in planned timeframes  ✓   Manage the day - to - day project activities and resources and chairs the project management team meetings  ✓   Provide   status   reporting   regarding   project   milestones,   deliverable,   dependencies,   risks   and   issues,  communicating across leadership  ✓   Manage project scope and changes  ✓   Develop and manage all aspects of project and program engagement from planning, external vendor  relationships, communications, resources, budget, change, risks and issues  ✓   Monitor, track and control outcomes to resolve issues, conflicts, dependencies and critical path deliverables`;

console.log('🧪 Testing Bypass Fix for Long Resume');
console.log('📏 Resume length:', navinsResume.length, 'characters');

async function testBypassFix() {
  try {
    console.log('📤 Sending long resume to test server on port 3008...');
    
    const response = await fetch('http://localhost:3008/api/optimize-resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileData: navinsResume,
        targetRole: 'program-manager'
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('✅ Resume optimization successful!');
    
    const data = result.data || result;
    const templates = data.templates;
    
    console.log('\n📋 Generated Templates:');
    if (templates && Array.isArray(templates)) {
      templates.forEach((template, index) => {
        console.log(`${index + 1}. ${template.name} (${template.style})`);
      });
      
      // Check if we got Senior Modern template
      const seniorModern = templates.find(t => 
        t.style === 'senior-modern' || t.name.includes('Senior Modern')
      );
      
      if (seniorModern) {
        console.log('\n🎉 SUCCESS: Senior Modern template generated!');
        console.log('✅ Long resume bypass has been REMOVED');
        console.log('✅ All resumes now go through Gemini optimization');
      } else {
        console.log('\n❌ Senior Modern template NOT found');
        console.log('Templates found:', templates.map(t => `${t.name} (${t.style})`));
      }
      
      console.log(`\n📊 Total templates generated: ${templates.length}`);
      
    } else {
      console.log('❌ No templates generated');
      console.log('Response:', JSON.stringify(result, null, 2));
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testBypassFix();