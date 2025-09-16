// Test frontend trimming with mock Gemini-optimized data
console.log("🧪 Testing frontend trimming logic...");

// Simulate processedData from a successful Gemini response
const mockGeminiData = {
  name: "John Smith",
  contact: {
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    location: "New York, NY",
    linkedin: "linkedin.com/in/johnsmith"
  },
  summary: "Senior Software Engineer with 8+ years of experience building scalable web applications and leading high-performing engineering teams. Expertise in full-stack development, cloud architecture, and agile methodologies. Proven track record of delivering complex projects on time and driving technical innovation across diverse industries. Passionate about mentoring junior developers and implementing best practices for code quality, testing, and continuous integration. Strong background in both startup environments and enterprise-scale systems.",
  skills: [
    "JavaScript", "TypeScript", "React", "Node.js", "Python", 
    "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB",
    "Redis", "Elasticsearch", "GraphQL", "REST APIs", "CI/CD",
    "Git", "Jest", "Cypress", "Terraform", "Jenkins", "Microservices"
  ],
  experience: [
    {
      title: "Senior Software Engineer",
      company: "TechCorp Inc",
      dates: "2021-2024",
      location: "San Francisco, CA",
      description: [
        "Developed and maintained scalable web applications serving 100K+ users using React, Node.js, and AWS",
        "Led team of 4 developers in successful migration from monolith to microservices architecture",
        "Implemented comprehensive CI/CD pipelines reducing deployment time by 70% and improving code quality",
        "Designed and built real-time analytics dashboard increasing user engagement by 45%",
        "Mentored 6 junior developers and established code review processes improving team productivity"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      dates: "2019-2021", 
      location: "San Francisco, CA",
      description: [
        "Built responsive web applications using React and Redux for state management",
        "Optimized database queries and implemented caching strategies improving performance by 40%",
        "Developed RESTful APIs handling 10K+ daily requests with 99.9% uptime",
        "Collaborated with product team to define technical requirements and user stories",
        "Implemented automated testing increasing code coverage from 60% to 90%"
      ]
    },
    {
      title: "Junior Developer",
      company: "WebDev Solutions",
      dates: "2018-2019",
      location: "Austin, TX", 
      description: [
        "Created dynamic user interfaces using HTML, CSS, JavaScript and jQuery",
        "Assisted in database design and development using MySQL and PHP",
        "Participated in agile development process and daily standups"
      ]
    }
  ],
  education: [
    {
      university: "Stanford University",
      degree: "Bachelor of Science in Computer Science",
      dates: "2014-2018",
      gpa: "3.8/4.0"
    }
  ],
  projects: [
    {
      name: "E-commerce Platform",
      description: [
        "Built full-stack e-commerce solution with React, Node.js, and PostgreSQL",
        "Integrated payment processing using Stripe API and inventory management system",
        "Implemented user authentication, shopping cart, and order tracking features"
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe API", "AWS"]
    },
    {
      name: "Task Management App", 
      description: [
        "Developed collaborative task management application with real-time updates",
        "Built drag-and-drop interface using React DnD and WebSocket for live collaboration"
      ],
      technologies: ["React", "Socket.io", "Express", "MongoDB"]
    },
    {
      name: "Weather Analytics Dashboard",
      description: [
        "Created data visualization dashboard for weather patterns using D3.js",
        "Integrated multiple weather APIs and implemented data caching strategies"
      ],
      technologies: ["D3.js", "Python", "Flask", "Redis"]
    }
  ],
  certifications: [
    "AWS Certified Solutions Architect - Associate (2023)",
    "React Developer Certification (2022)", 
    "Google Cloud Professional Developer (2021)",
    "Certified Kubernetes Administrator (2020)"
  ],
  awards: [
    { name: "Employee of the Year", year: "2023" },
    { name: "Innovation Award for Best Technical Solution", year: "2022" }
  ],
  publications: [
    "Building Scalable React Applications: A Comprehensive Guide. TechJournal. 2023",
    "Microservices Best Practices in Node.js. DevMagazine. 2022"
  ],
  metadata: {
    source: 'gemini',
    requestId: 'test-12345'
  },
  isOptimized: true,
  style: 'senior-modern' // This will show all sections
};

// Test Concise Classic data (trimmed version)
const conciseData = { ...mockGeminiData, style: 'concise-classic' };

console.log("\n📊 ORIGINAL DATA COUNTS:");
console.log(`Summary length: ${mockGeminiData.summary.length} chars`);
console.log(`Skills: ${mockGeminiData.skills.length} items`);
console.log(`Experience: ${mockGeminiData.experience.length} jobs`);
console.log(`Projects: ${mockGeminiData.projects.length} projects`); 
console.log(`Education: ${mockGeminiData.education.length} degrees`);
console.log(`Certifications: ${mockGeminiData.certifications.length} certs`);
console.log(`Awards: ${mockGeminiData.awards.length} awards`);
console.log(`Publications: ${mockGeminiData.publications.length} publications`);

// Simulate the trimForConciseClassic function
function trimForConciseClassic(sections) {
  const trimmed = { ...sections };
  
  // Short summary (first 2 sentences or 150 chars max)
  if (trimmed.summary) {
    const sentences = trimmed.summary.split(/[.!?]+/);
    if (sentences.length > 2) {
      trimmed.summary = sentences.slice(0, 2).join('. ').trim() + '.';
    }
    if (trimmed.summary.length > 150) {
      trimmed.summary = trimmed.summary.substring(0, 150).trim() + '...';
    }
  }
  
  // Top 12 skills only
  if (trimmed.skills && Array.isArray(trimmed.skills)) {
    trimmed.skills = trimmed.skills.slice(0, 12);
  }
  
  // Max 3 jobs with 3 bullets each
  if (trimmed.experience && Array.isArray(trimmed.experience)) {
    trimmed.experience = trimmed.experience.slice(0, 3).map(exp => ({
      ...exp,
      description: Array.isArray(exp.description) ? exp.description.slice(0, 3) : exp.description
    }));
  }
  
  // Max 2 projects with 2 bullets each
  if (trimmed.projects && Array.isArray(trimmed.projects)) {
    trimmed.projects = trimmed.projects.slice(0, 2).map(project => ({
      ...project,
      description: Array.isArray(project.description) ? project.description.slice(0, 2) : project.description
    }));
  }
  
  // Education - keep all but trim descriptions
  if (trimmed.education && Array.isArray(trimmed.education)) {
    trimmed.education = trimmed.education.map(edu => ({
      university: edu.university || edu.institution,
      degree: edu.degree,
      year: edu.year || edu.dates
      // Remove GPA, honors, coursework details for concise version
    }));
  }
  
  // Certifications - keep all but as simple strings
  if (trimmed.certifications && Array.isArray(trimmed.certifications)) {
    trimmed.certifications = trimmed.certifications.map(cert => 
      typeof cert === 'string' ? cert : cert.name || cert.title || String(cert)
    );
  }
  
  // Remove optional sections for concise version
  delete trimmed.publications;
  delete trimmed.awards;
  delete trimmed.coursework;
  delete trimmed.volunteer;
  delete trimmed.languages;
  delete trimmed.patents;
  delete trimmed.honors;
  
  return trimmed;
}

const trimmedData = trimForConciseClassic(mockGeminiData);

console.log("\n📊 TRIMMED DATA COUNTS (Concise Classic):");
console.log(`Summary length: ${trimmedData.summary.length} chars`);
console.log(`Skills: ${trimmedData.skills.length} items`);
console.log(`Experience: ${trimmedData.experience.length} jobs`);
console.log(`Projects: ${trimmedData.projects.length} projects`);
console.log(`Education: ${trimmedData.education.length} degrees`);
console.log(`Certifications: ${trimmedData.certifications.length} certs`);
console.log(`Awards: ${trimmedData.awards ? trimmedData.awards.length : 'REMOVED'} awards`);
console.log(`Publications: ${trimmedData.publications ? trimmedData.publications.length : 'REMOVED'} publications`);

console.log("\n✅ Frontend trimming logic test completed!");
console.log("\n🎯 Expected behavior:");
console.log("- Senior Modern: Shows ALL sections including awards, publications, etc.");
console.log("- Concise Classic: Shows core sections only (summary, skills, experience, education, projects, certifications)");
console.log("- Both templates should show '✨ AI Optimized' badge when metadata.source === 'gemini' && isOptimized === true");