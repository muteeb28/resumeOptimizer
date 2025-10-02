import { generatePDF } from './server/services/pdfGenerator.js';

// Simple test HTML to verify page breaks work
const testHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.4; margin: 0; padding: 0.5in; }
        .section { margin-bottom: 1rem; }
        h1 { color: #333; margin-bottom: 0.5rem; }
        h2 { color: #666; margin-bottom: 0.5rem; }
        .experience-item { margin-bottom: 1.5rem; padding: 1rem; border-left: 3px solid #007acc; }
        .job-description { margin-top: 0.5rem; }
    </style>
</head>
<body>
    <div class="section">
        <h1>John Doe</h1>
        <p>Software Engineer | john.doe@email.com | (555) 123-4567</p>
    </div>

    <div class="section">
        <h2>Professional Experience</h2>
        
        <div class="experience-item">
            <h3>Senior Software Engineer - Tech Corp (2020-Present)</h3>
            <div class="job-description">
                <ul>
                    <li>Led development of scalable web applications serving 1M+ users</li>
                    <li>Implemented microservices architecture reducing system latency by 40%</li>
                    <li>Mentored junior developers and conducted code reviews</li>
                    <li>Technologies: React, Node.js, PostgreSQL, AWS, Docker</li>
                </ul>
            </div>
        </div>

        <div class="experience-item">
            <h3>Software Engineer - StartupCo (2018-2020)</h3>
            <div class="job-description">
                <ul>
                    <li>Built responsive web applications from scratch using modern frameworks</li>
                    <li>Collaborated with design team to implement pixel-perfect UI/UX</li>
                    <li>Optimized database queries improving performance by 60%</li>
                    <li>Participated in agile development processes and sprint planning</li>
                </ul>
            </div>
        </div>

        <div class="experience-item">
            <h3>Junior Developer - WebDev Inc (2016-2018)</h3>
            <div class="job-description">
                <ul>
                    <li>Developed and maintained client websites using HTML, CSS, JavaScript</li>
                    <li>Fixed bugs and implemented new features based on client feedback</li>
                    <li>Learned version control with Git and collaborative development</li>
                    <li>Supported legacy systems and performed routine maintenance</li>
                </ul>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Education</h2>
        <div>
            <h3>Bachelor of Science in Computer Science</h3>
            <p>University of Technology (2012-2016)</p>
            <p>GPA: 3.8/4.0, Magna Cum Laude</p>
        </div>
    </div>

    <div class="section">
        <h2>Core Competencies</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem;">
            <div>JavaScript/TypeScript</div>
            <div>React/Vue.js</div>
            <div>Node.js/Express</div>
            <div>Python/Django</div>
            <div>PostgreSQL/MongoDB</div>
            <div>AWS/Docker</div>
            <div>Git/GitHub</div>
            <div>REST APIs</div>
            <div>Agile/Scrum</div>
        </div>
    </div>
</body>
</html>
`;

async function testPdfGeneration() {
    try {
        console.log('🧪 Testing PDF generation with improved settings...');
        
        const pdfBuffer = await generatePDF(testHtml, {
            format: 'Letter',
            margin: '0.5in',
            timeout: 30000
        });
        
        console.log(`✅ PDF generated successfully! Size: ${pdfBuffer.length} bytes`);
        
        // Save to file for inspection
        await import('fs/promises').then(fs => 
            fs.writeFile('test-resume.pdf', pdfBuffer)
        );
        
        console.log('📄 Test PDF saved as test-resume.pdf');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

// Run the test
testPdfGeneration();