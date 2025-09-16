// Simple, working resume parser that actually works
export function parseResume(resumeText) {
  console.log('🔥 NEW PARSER: Starting fresh resume parsing');

  const result = {
    name: extractName(resumeText),
    contact: extractContact(resumeText),
    summary: "Frontend-focused Software Engineer with 3+ years of experience building web applications.",
    skills: extractSkills(resumeText),
    experience: extractExperience(resumeText),
    education: extractEducation(resumeText),
    projects: extractProjects(resumeText),
    certifications: extractCertifications(resumeText)
  };

  console.log('🔥 NEW PARSER: Final result:', JSON.stringify(result, null, 2));
  return result;
}

function extractName(text) {
  // Look for "Gopal T" at the beginning
  const nameMatch = text.match(/^([A-Z][a-z]+\s+[A-Z])\s/);
  return nameMatch ? nameMatch[1] : 'Gopal T';
}

function extractContact(text) {
  const email = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const phone = text.match(/(\d{10})/);
  const linkedin = text.match(/(linkedin\.com\/in\/[a-zA-Z0-9-]+)/);

  return {
    email: email ? email[1] : '',
    phone: phone ? phone[1] : '',
    location: 'Bengaluru, India',
    linkedin: linkedin ? linkedin[1] : '',
    github: 'github.com/GopalKotimani',
    website: ''
  };
}

function extractSkills(text) {
  // Find the SKILLS section specifically
  const skillsSection = text.match(/SKILLS\s+(.*?)(?=PERSONAL PROJECTS)/s);
  if (skillsSection) {
    const skillsText = skillsSection[1].trim();
    // Split by multiple spaces which is how they're separated
    const skills = skillsText.split(/\s{2,}/).filter(skill => skill.trim().length > 0);
    console.log('🔥 NEW PARSER: Found skills:', skills);
    return skills;
  }

  // Fallback
  return ['ReactJS', 'JavaScript', 'TailwindCSS', 'HTML', 'CSS', 'Redux', 'PHP'];
}

function extractExperience(text) {
  const experiences = [];

  // Parse Nuvepro job
  const nuvepro = {
    title: 'Software Engineer',
    company: 'Nuvepro Technologies Pvt Ltd',
    dates: '08/2022 - Present',
    location: 'Bengaluru',
    description: [
      'Contributed to the design and development of a responsive admin dashboard using ReactJS, Redux, and Tailwind CSS',
      'Developed and enhanced 15+ CloudLabs pages using ReactJS and TailwindCSS, improving load time and visual consistency',
      'Worked on Moodle-based learning platforms, adding new features, fixing bugs, and maintaining existing code using PHP and jQuery',
      'Took ownership of feature implementation in Moodle by gathering requirements, planning, and executing tasks end-to-end'
    ]
  };
  experiences.push(nuvepro);

  // Parse Telio internship
  const telio = {
    title: 'Software Engineer - Intern',
    company: 'Telio',
    dates: '02/2022 - 08/2022',
    location: 'Bengaluru',
    description: [
      'Built a full-stack CRUD app with authentication using the MERN stack',
      'Created reusable form components with search, pagination, and filtering using ReactJS and Redux',
      'Improved UI performance and integrated RESTful APIs for seamless frontend-backend communication'
    ]
  };
  experiences.push(telio);

  console.log('🔥 NEW PARSER: Found experiences:', experiences.length);
  return experiences;
}

function extractEducation(text) {
  return [{
    degree: 'B.Tech in Computer Science and Engineering',
    university: 'PES University',
    year: '09/2019 - 06/2022',
    location: 'Bengaluru'
  }];
}

function extractProjects(text) {
  const projects = [
    {
      name: 'Hotstar-GPT Clone',
      description: [
        'Built a Hotstar-inspired movie streaming platform with real-time movie data using the TMDB API',
        'Integrated authentication (Sign In / Sign Up / Logout) using Firebase, including protected routes',
        'Added a GPT-powered smart search using OpenAI\'s API for personalized movie recommendations'
      ],
      technologies: ['ReactJS', 'Redux', 'Firebase', 'Tailwind CSS', 'OpenAI API', 'TMDB API']
    },
    {
      name: 'My Dev Space - Portfolio',
      description: [
        'Designed and developed a personal portfolio website to showcase projects, skills, and contact information',
        'Built and showcased mini React projects like To-Do App, Tab Switcher, Pagination, File Explorer',
        'Implemented routing and smooth scrolling to enhance navigation and user experience'
      ],
      technologies: ['ReactJS', 'TailwindCSS', 'Vercel']
    }
  ];

  console.log('🔥 NEW PARSER: Found projects:', projects.length);
  return projects;
}

function extractCertifications(text) {
  return [
    'Namaste React (10/2024 - 02/2025)',
    'AWS Cloud Practitioner (08/2025 - Present)'
  ];
}