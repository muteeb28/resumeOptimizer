// Debug script to understand Navin's experience section format

const navinExperienceSection = `PROFESSIONAL CONTOUR
Capgemini India , Pune (May 22 – June 25)
Program Manager
Key Deliverables:
✓ Define the overall programme scope, objectives, and success criteria in alignment with organisational goals 
and client expectations. Engaging other Oracle resources and partners in a consultative process to maximise 
sales.
✓ Develop and maintain programme roadmaps, timelines, and milestones to ensure effective execution.

BLUECONCH TECHNOLOGIES, Pune (Sept'21– May 22)
Senior Program Manager
Key Deliverables:
✓ Manage a portfolio of complex initiatives that span one or multiple lines of business
✓ Full project life cycle ownership: successful project delivery will include full implementation from initiation to 
deployment for one major or several minor initiatives simultaneously

GLOBANT INDIA, Pune (Sept'20 – Sept'21)
Senior Project Manager
Key Deliverables:
✓ Accountable for assisting the product owner with the product backlog
✓ Develop and maintain positive and productive working relationships with customers 

ATOS SYNTEL, Pune / US (Dec'10 – Jun'20)
Senior Consultant
Key Deliverables:
✓ Facilitated Agile team to increase its throughput by 15% by swarming around features and paired 
programming
✓ Responsible for team performance evaluation and determine training needs`;

console.log('🔍 Analyzing Navin\'s Experience Section Format:\n');
console.log(navinExperienceSection);
console.log('\n' + '='.repeat(60));

// Test different regex patterns
console.log('📋 Testing Regex Patterns:\n');

// Current Pattern 2: Company, Location (Dates) followed by Title
const pattern2 = /([A-Za-z\s&\.,']+?)\s*,\s*([A-Za-z\s,]+?)\s*\(([^)]*(?:19|20)\d{2}[^)]*)\)\n([A-Za-z\s&]+?)(?=\n|$)/g;

// New Pattern for Navin: Company, Location (Dates) \n Title
const navinPattern = /([A-Za-z\s&\.,]+?),?\s*([A-Za-z\s\/]+?)\s*\(([^)]+(?:19|20)\d{2}[^)]*)\)\s*\n([A-Za-z\s&]+?)(?=\nKey|$)/g;

// Test Pattern 2
console.log('Pattern 2 Results:');
let matches = [];
let match;
while ((match = pattern2.exec(navinExperienceSection)) !== null) {
    matches.push(match);
    console.log(`  Company: "${match[1]}", Location: "${match[2]}", Dates: "${match[3]}", Title: "${match[4]}"`);
}
console.log(`  Total matches: ${matches.length}\n`);

// Reset regex
pattern2.lastIndex = 0;

// Test Navin Pattern
console.log('Navin Pattern Results:');
matches = [];
while ((match = navinPattern.exec(navinExperienceSection)) !== null) {
    matches.push(match);
    console.log(`  Company: "${match[1]}", Location: "${match[2]}", Dates: "${match[3]}", Title: "${match[4]}"`);
}
console.log(`  Total matches: ${matches.length}\n`);

// Let's also test a simpler approach - look for lines with dates in parentheses
console.log('📅 Lines with dates in parentheses:');
const lines = navinExperienceSection.split('\n');
lines.forEach((line, idx) => {
    if (/\(.*(?:19|20)\d{2}.*\)/.test(line)) {
        console.log(`  Line ${idx}: "${line.trim()}"`);
        if (idx + 1 < lines.length) {
            console.log(`    Next line: "${lines[idx + 1].trim()}"`);
        }
    }
});

console.log('\n💡 Pattern Analysis Complete!');