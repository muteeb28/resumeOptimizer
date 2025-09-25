// Mock data designed to trigger multi-page resume layout
export const multiPageTestData = {
  name: "John Senior Developer",
  contact: {
    email: "john.senior@example.com",
    phone: "555-123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/johnsenior",
    github: "github.com/johnsenior"
  },
  summary: "Senior Full-Stack Software Engineer with over 8 years of comprehensive experience in designing, developing, and maintaining scalable web applications and enterprise software solutions. Expertise spans across multiple programming languages including JavaScript, TypeScript, Python, Java, and C#, with deep proficiency in modern frameworks such as React.js, Angular, Vue.js, Node.js, Express.js, Django, and Spring Boot. Proven track record of leading cross-functional teams, architecting microservices, implementing DevOps practices, and driving digital transformation initiatives in both startup and enterprise environments. Strong background in cloud technologies (AWS, Azure, GCP), containerization (Docker, Kubernetes), CI/CD pipelines, database design (SQL and NoSQL), and agile methodologies.",
  
  skills: [
    "JavaScript", "TypeScript", "React.js", "Angular", "Vue.js", "Node.js", "Express.js", 
    "Python", "Django", "Flask", "Java", "Spring Boot", "C#", ".NET", "PHP", "Laravel",
    "HTML5", "CSS3", "SASS", "Less", "Tailwind CSS", "Bootstrap", "Material-UI",
    "MongoDB", "PostgreSQL", "MySQL", "Redis", "Elasticsearch", "GraphQL", "REST APIs",
    "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins", "GitLab CI",
    "Git", "SVN", "Jira", "Confluence", "Slack", "Figma", "Adobe XD", "Sketch"
  ],
  
  experience: [
    {
      title: "Senior Full-Stack Engineer & Tech Lead",
      company: "TechCorp Solutions Inc.",
      dates: "01/2021 - Present",
      location: "San Francisco, CA",
      description: [
        "Led a cross-functional team of 8 developers in designing and implementing a microservices architecture that improved system scalability by 300% and reduced deployment time by 75%",
        "Architected and developed a comprehensive e-commerce platform using React.js, Node.js, and PostgreSQL, serving over 100,000 daily active users with 99.9% uptime",
        "Implemented advanced CI/CD pipelines using Jenkins and Docker, reducing manual deployment efforts by 90% and minimizing production issues by 60%",
        "Mentored junior developers through code reviews, pair programming sessions, and technical workshops, resulting in a 40% improvement in team productivity",
        "Collaborated with product managers and UX designers to translate business requirements into technical specifications and user-friendly interfaces",
        "Optimized database queries and implemented caching strategies using Redis, improving application performance by 150% and reducing server response times",
        "Designed and implemented RESTful APIs and GraphQL endpoints, enabling seamless integration with third-party services and mobile applications",
        "Established coding standards, documentation practices, and testing frameworks that improved code quality and reduced bug reports by 45%"
      ]
    },
    {
      title: "Full-Stack Software Engineer",
      company: "InnovateSoft Technologies",
      dates: "03/2019 - 12/2020",
      location: "San Francisco, CA",
      description: [
        "Developed and maintained multiple client-facing web applications using React.js, Angular, and Vue.js, serving diverse industries including healthcare, finance, and education",
        "Built robust backend services using Node.js, Express.js, and Python Django, handling high-traffic loads and complex business logic",
        "Integrated payment processing systems (Stripe, PayPal) and third-party APIs, enabling seamless financial transactions for e-commerce platforms",
        "Implemented comprehensive testing suites using Jest, Cypress, and Selenium, achieving 85% code coverage and reducing production bugs significantly",
        "Collaborated with DevOps team to deploy applications on AWS and Azure cloud platforms, utilizing services like EC2, S3, Lambda, and Azure Functions",
        "Participated in agile development processes, including sprint planning, daily standups, and retrospectives, consistently meeting project deadlines"
      ]
    },
    {
      title: "Software Developer",
      company: "StartupXYZ",
      dates: "06/2017 - 02/2019",
      location: "Austin, TX",
      description: [
        "Contributed to the development of a SaaS platform from ground up, helping the company grow from 10 to 500+ customers within 18 months",
        "Developed responsive web interfaces using HTML5, CSS3, JavaScript ES6+, and modern CSS frameworks like Bootstrap and Material-UI",
        "Built and optimized MySQL and MongoDB databases, designing efficient schemas and implementing data migration scripts",
        "Participated in code reviews, version control using Git, and collaborated using tools like Slack, Jira, and Confluence",
        "Assisted in customer support and bug resolution, gaining valuable insights into user experience and product improvement opportunities"
      ]
    },
    {
      title: "Junior Web Developer",
      company: "WebSolutions Agency",
      dates: "08/2016 - 05/2017",
      location: "Austin, TX",
      description: [
        "Developed custom WordPress themes and plugins for small to medium-sized businesses, improving their online presence and user engagement",
        "Created responsive website layouts using HTML, CSS, JavaScript, and PHP, ensuring cross-browser compatibility and mobile responsiveness",
        "Collaborated with designers and project managers to deliver websites on time and within budget constraints",
        "Performed website maintenance, security updates, and performance optimizations for existing client projects"
      ]
    }
  ],
  
  projects: [
    {
      name: "Enterprise Resource Planning (ERP) System",
      description: [
        "Led the development of a comprehensive ERP system for a manufacturing company, integrating inventory management, HR, finance, and customer relationship modules",
        "Utilized React.js for the frontend, Node.js with Express for the backend, and PostgreSQL for data persistence, supporting over 1,000 concurrent users",
        "Implemented role-based access control, real-time notifications, and advanced reporting features with data visualization using D3.js and Chart.js"
      ],
      technologies: ["React.js", "Node.js", "PostgreSQL", "Socket.io", "D3.js", "Docker", "AWS"]
    },
    {
      name: "Real-Time Collaboration Platform",
      description: [
        "Developed a Slack-like real-time messaging and collaboration platform with file sharing, video calls, and project management features",
        "Implemented WebSocket connections for real-time messaging, WebRTC for video conferencing, and AWS S3 for secure file storage",
        "Built a scalable architecture supporting multiple workspaces, channels, and user management with advanced search functionality"
      ],
      technologies: ["Vue.js", "Python Django", "WebSocket", "WebRTC", "Redis", "AWS S3", "Kubernetes"]
    },
    {
      name: "AI-Powered Content Management System",
      description: [
        "Created an intelligent CMS with AI-powered content suggestions, automated SEO optimization, and advanced analytics dashboard",
        "Integrated OpenAI GPT API for content generation, implemented machine learning models for user behavior analysis",
        "Designed a plugin architecture allowing third-party developers to extend functionality through custom modules"
      ],
      technologies: ["Angular", "Python Flask", "TensorFlow", "OpenAI API", "MongoDB", "Elasticsearch"]
    }
  ],
  
  education: [
    {
      degree: "Master of Science in Computer Science",
      university: "Stanford University",
      year: "2014 - 2016",
      location: "Stanford, CA",
      gpa: "3.8/4.0"
    },
    {
      degree: "Bachelor of Science in Software Engineering",
      university: "University of California, Berkeley",
      year: "2010 - 2014",
      location: "Berkeley, CA",
      gpa: "3.6/4.0"
    }
  ],
  
  certifications: [
    "AWS Certified Solutions Architect - Professional (2023)",
    "Google Cloud Professional Cloud Architect (2022)",
    "Microsoft Azure Solutions Architect Expert (2022)",
    "Certified Kubernetes Administrator (CKA) (2021)",
    "MongoDB Certified Developer (2020)",
    "Oracle Certified Professional Java SE 11 Developer (2020)",
    "Scrum Master Certification (CSM) (2019)",
    "Docker Certified Associate (2019)"
  ],
  
  awards: [
    { name: "Employee of the Year", year: "2022" },
    { name: "Innovation Award for Best Technical Solution", year: "2021" },
    { name: "Outstanding Team Leadership Award", year: "2020" }
  ],
  
  publications: [
    "Microservices Architecture Patterns for Scalable Web Applications - IEEE Software Magazine (2023)",
    "Modern JavaScript Frameworks: A Comparative Analysis - ACM Computing Surveys (2022)",
    "Cloud-Native Development Best Practices - Journal of Systems and Software (2021)"
  ],
  
  style: "senior-modern",
  templateName: "Senior Modern Multi-Page Test"
};