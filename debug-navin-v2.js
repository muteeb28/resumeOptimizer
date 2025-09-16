// Debug Navin's actual resume format to understand the parsing issue

const navinSection = `Capgemini India , Pune (May 22 – June 25)
Program Manager`;

console.log('🔍 Analyzing actual format:');
console.log(`"${navinSection}"`);
console.log('\nCharacter analysis:');
for (let i = 0; i < navinSection.length; i++) {
    const char = navinSection[i];
    const code = char.charCodeAt(0);
    if (code > 127 || char === '-' || char === '–' || char === '—') {
        console.log(`Position ${i}: "${char}" (code: ${code})`);
    }
}

// Test if the issue is the special dash character
console.log('\n🔧 Testing date regex:');
const testLine = navinSection.split('\n')[0];
console.log(`Testing line: "${testLine}"`);

// Basic date test
const hasYear = /(?:19|20)\d{2}/.test(testLine);
console.log(`Contains year: ${hasYear}`);

// Test with parentheses
const hasParentheses = /\([^)]*(?:19|20)\d{2}[^)]*\)/.test(testLine);
console.log(`Has parentheses with year: ${hasParentheses}`);

// Let's build a working regex step by step
console.log('\n📋 Building regex step by step:');

// Step 1: Match the company name
const companyMatch = testLine.match(/^([^,\(]+)/);
console.log(`Company match: ${companyMatch ? `"${companyMatch[1].trim()}"` : 'No match'}`);

// Step 2: Match location and dates in parentheses
const locationDateMatch = testLine.match(/,\s*([^(]+)\s*\(([^)]+)\)/);
console.log(`Location/Date match: ${locationDateMatch ? `Location: "${locationDateMatch[1].trim()}", Dates: "${locationDateMatch[2].trim()}"` : 'No match'}`);

// Step 3: Combined pattern
const fullPattern = /^([^,\(]+),\s*([^(]+)\s*\(([^)]+)\)/;
const fullMatch = testLine.match(fullPattern);
if (fullMatch) {
    console.log(`\n✅ Full match found:`);
    console.log(`  Company: "${fullMatch[1].trim()}"`);
    console.log(`  Location: "${fullMatch[2].trim()}"`);
    console.log(`  Dates: "${fullMatch[3].trim()}"`);
} else {
    console.log(`\n❌ Full pattern failed`);
}

console.log('\n🎯 Next we need to get the title from the next line...');