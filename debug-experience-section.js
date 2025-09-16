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
Bachelor's Degree in Commerce from University of Mumbai in 2001`;

console.log('🔍 Debugging Experience Section Detection\n');

// Test the experience section regex
const experienceRegex = /(?:EXPERIENCE|PROFESSIONAL EXPERIENCE|WORK EXPERIENCE|PROFESSIONAL CONTOUR)[\s\S]*?(?=\n(?:EDUCATION|SKILLS|PROJECTS|CERTIFICATIONS|PERSONAL DETAILS)|$)/i;

console.log('📋 Testing experience section regex...');
const experienceMatch = navinResumeText.match(experienceRegex);

if (experienceMatch) {
    const experienceText = experienceMatch[0];
    console.log('✅ Experience section found!');
    console.log(`📏 Length: ${experienceText.length} characters`);
    console.log('\n📄 Experience section content:');
    console.log('"' + experienceText + '"');
    
    console.log('\n📋 Testing line-by-line parsing...');
    const lines = experienceText.split('\n');
    console.log(`📊 Total lines: ${lines.length}`);
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line) {
            console.log(`Line ${i}: "${line}"`);
            
            // Test company pattern
            const companyMatch = line.match(/^([A-Za-z\s&\.,]+?),\s*([A-Za-z\s\/]+?)\s*\(([^)]+)\)/);
            if (companyMatch) {
                console.log(`  🏢 COMPANY MATCH! Company: "${companyMatch[1]}", Location: "${companyMatch[2]}", Dates: "${companyMatch[3]}"`);
                if (i + 1 < lines.length) {
                    const nextLine = lines[i + 1].trim();
                    console.log(`  📝 Next line (potential title): "${nextLine}"`);
                }
            }
        }
    }
} else {
    console.log('❌ Experience section NOT found!');
    console.log('\n🔍 Let\'s check what sections ARE found:');
    
    const sections = navinResumeText.match(/^[A-Z][A-Z\s]+$/gm);
    if (sections) {
        console.log('📋 Found sections:');
        sections.forEach(section => console.log(`  - "${section}"`));
    }
}