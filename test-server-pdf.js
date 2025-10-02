// Test script to verify our PDF generation fixes work
import fetch from 'node-fetch';
import fs from 'fs/promises';

const testHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.4; margin: 0; padding: 20px; }
        h1 { color: #333; margin-bottom: 10px; }
        h2 { color: #666; margin: 20px 0 10px 0; font-size: 18px; }
        .section { margin-bottom: 15px; }
    </style>
</head>
<body>
    <div class="section">
        <h1>Aatika Khan</h1>
        <p>Software Engineer | aatika@email.com | (555) 123-4567</p>
    </div>

    <div class="section">
        <h2>EXECUTIVE SUMMARY</h2>
        <p>Highly accomplished Lead Mobile Developer with 8+ years of pioneering app development, developing and launching multiple iOS mobile apps handling over 1 million downloads. Expertise in Flutter, React Native, Firebase, and a strong foundation in full-stack development. Adept at building cross-functional teams, innovative project lifecycles, and delivering high-quality solutions from concept to launch. Currently pursuing an MS in AI at Arizona State University.</p>
    </div>

    <div class="section">
        <h2>CORE COMPETENCIES</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin: 10px 0;">
            <div>Programming Languages: Java, Kotlin, Swift, Python, JavaScript, C#, Dart</div>
            <div>Mobile Development: Flutter, React Native, Android, iOS, Cross-Platform</div>
            <div>Web Technologies: React, Node.js, HTML5, CSS3, JavaScript</div>
            <div>Database: Firestore, Core Data Services, SQL, API Management, MySQL, Oracle, MongoDB</div>
            <div>Cloud Technologies: GCP, MS Azure, API Management, AWS Cloud Services, Docker</div>
            <div>Tools & Methodologies: Git, REST API, Agile, CI/CD, JIRA, Project Management, A/B Testing</div>
        </div>
    </div>

    <div class="section">
        <h2>PROFESSIONAL EXPERIENCE</h2>
        
        <div style="margin-bottom: 20px; border-left: 3px solid #007acc; padding-left: 15px;">
            <h3>Lead Mobile Developer (Contract) - Atos Claims Ltd</h3>
            <p><strong>Dates:</strong> Jan 2023 - Mar 2024</p>
            <ul>
                <li>Spearheaded the end-to-end development of a comprehensive cross-platform mobile application collecting operational efficiency</li>
                <li>Managed the full application lifecycle: architecture planning, UI/UX, backend development, cloud solutions</li>
                <li>Collaborated with 5+ teams across various business units to define project requirements and technical solutions</li>
            </ul>
        </div>

        <div style="margin-bottom: 20px; border-left: 3px solid #007acc; padding-left: 15px;">
            <h3>Lead Mobile Engineer (Contract) - Ion Claims Solutions</h3>
            <p><strong>Dates:</strong> Jul 2022 - Jan 2023</p>
            <ul>
                <li>Designed and developed highly scalable Flutter application to deliver 100K+ users</li>
                <li>Managed the full application lifecycle: architecture planning, UI/UX, backend development, cloud solutions</li>
                <li>Enhanced application security measures to deliver compliance with data privacy regulations</li>
            </ul>
        </div>
    </div>

    <div class="section">
        <h2>EDUCATION</h2>
        <div>
            <h3>Master of Science in Artificial Intelligence</h3>
            <p>Arizona State University (2023-Present)</p>
        </div>
    </div>
</body>
</html>
`;

async function testPdfGeneration() {
    try {
        console.log('🧪 Testing enhanced PDF generation...');
        
        const response = await fetch('http://localhost:3007/api/generate-pdf', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                html: testHtml,
                options: {
                    format: 'Letter',
                    margin: '0.4in',
                    scale: 1.0,
                    preferCSSPageSize: true,
                    printBackground: true,
                    timeout: 60000
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
        }

        const pdfBuffer = await response.arrayBuffer();
        console.log(`✅ PDF generated successfully! Size: ${pdfBuffer.byteLength} bytes`);
        
        // Save the test PDF
        await fs.writeFile('test-enhanced-pdf.pdf', Buffer.from(pdfBuffer));
        console.log('📄 Test PDF saved as test-enhanced-pdf.pdf');
        
        // Also test the content in the console
        console.log('🔍 Check the PDF to see if "PROFESSIONAL EXPERIENCE" header is properly handled!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        
        if (error.message.includes('ECONNREFUSED')) {
            console.log('💡 Make sure the server is running on port 3007');
            console.log('   Run: cd server && node server.js');
        }
    }
}

// Run the test
testPdfGeneration();