import React from 'react';

interface TemplatePreviewProps {
  templateId: number;
  className?: string;
  data?: any; // Optional template data to display
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ templateId, className = "", data }) => {
  // Use provided data or fallback to default data
  const resumeData = data || {
    name: "John Doe",
    contact: {
      email: "john@email.com",
      phone: "(555) 123-4567",
      location: "New York, NY"
    },
    summary: "Experienced professional with proven track record in software development.",
    skills: ["React", "JavaScript", "Python", "AWS", "SQL", "Docker"],
    experience: [
      {
        title: "Senior Developer",
        company: "Tech Corp",
        dates: "2020-2023",
        description: ["Led development projects", "Improved system performance"]
      }
    ],
    education: [
      {
        degree: "Bachelor of Computer Science",
        university: "University of Technology",
        year: "2018"
      }
    ],
    projects: [
      {
        name: "E-commerce Platform",
        description: "Built scalable e-commerce solution",
        technologies: ["React", "Node.js", "MongoDB"]
      }
    ]
  };

  const getTemplatePreview = (id: number) => {
    switch (id) {
      case 1: // Concise Classic (Classic Professional)
        return (
          <div className="bg-white p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Header */}
            <div className="text-center py-2 border-b border-gray-300 mb-2">
              <h1 className="font-bold text-gray-900 text-sm mb-1">{(resumeData.name || 'JOHN DOE').toUpperCase()}</h1>
              <div className="flex justify-center items-center space-x-2 text-gray-600 text-xs">
                {resumeData.contact?.email && <span>{resumeData.contact.email}</span>}
                {resumeData.contact?.email && resumeData.contact?.phone && <span>•</span>}
                {resumeData.contact?.phone && <span>{resumeData.contact.phone}</span>}
                {resumeData.contact?.phone && resumeData.contact?.location && <span>•</span>}
                {resumeData.contact?.location && <span>{resumeData.contact.location}</span>}
              </div>
            </div>
            
            {/* Professional Summary */}
            {resumeData.summary && (
              <div className="mb-2">
                <h2 className="text-xs font-bold text-gray-800 mb-1 border-b border-gray-300 pb-0.5 uppercase tracking-wider">PROFESSIONAL SUMMARY</h2>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {resumeData.summary.length > 150 ? resumeData.summary.substring(0, 150) + '...' : resumeData.summary}
                </p>
              </div>
            )}
            
            {/* Core Skills */}
            {resumeData.skills && resumeData.skills.length > 0 && (
              <div className="mb-2">
                <h2 className="text-xs font-bold text-gray-800 mb-1 border-b border-gray-300 pb-0.5 uppercase tracking-wider">CORE SKILLS</h2>
                <div className="grid grid-cols-2 gap-1">
                  {(Array.isArray(resumeData.skills) ? resumeData.skills : resumeData.skills.split(',').map((s: string) => s.trim())).slice(0, 6).map((skill: string, idx: number) => (
                    <span key={idx} className="text-xs text-gray-700">• {skill}</span>
                  ))}
                </div>
              </div>
            )}
            
            {/* Professional Experience */}
            {resumeData.experience && resumeData.experience.length > 0 && (
              <div className="mb-2">
                <h2 className="text-xs font-bold text-gray-800 mb-1 border-b border-gray-300 pb-0.5 uppercase tracking-wider">PROFESSIONAL EXPERIENCE</h2>
                <div className="space-y-1">
                  {resumeData.experience.slice(0, 2).map((exp: any, idx: number) => (
                    <div key={idx}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xs font-semibold text-gray-900">{exp.title}</h3>
                          <p className="text-xs font-medium text-gray-800">{exp.company}</p>
                        </div>
                        <span className="text-xs text-gray-600">{exp.dates || exp.duration}</span>
                      </div>
                      {exp.description && Array.isArray(exp.description) && (
                        <ul className="text-gray-700 text-xs ml-2 mt-0.5 space-y-0.5">
                          {exp.description.slice(0, 2).map((point: string, i: number) => (
                            <li key={i}>• {point.length > 60 ? point.substring(0, 60) + '...' : point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Education */}
            {resumeData.education && resumeData.education.length > 0 && (
              <div className="mb-2">
                <h2 className="text-xs font-bold text-gray-800 mb-1 border-b border-gray-300 pb-0.5 uppercase tracking-wider">EDUCATION</h2>
                {resumeData.education.slice(0, 1).map((edu: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div>
                      <div className="text-xs font-semibold text-gray-900">{edu.degree}</div>
                      <div className="text-xs text-gray-700">{edu.university || edu.institution}</div>
                    </div>
                    <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Projects */}
            {resumeData.projects && resumeData.projects.length > 0 && (
              <div>
                <h2 className="text-xs font-bold text-gray-800 mb-1 border-b border-gray-300 pb-0.5 uppercase tracking-wider">KEY PROJECTS</h2>
                <div className="space-y-1">
                  {resumeData.projects.slice(0, 1).map((project: any, idx: number) => (
                    <div key={idx}>
                      <h3 className="font-semibold text-gray-900 text-xs">{project.name}</h3>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        {project.description && project.description.length > 80 
                          ? project.description.substring(0, 80) + '...' 
                          : project.description}
                      </p>
                      {project.technologies && (
                        <div className="text-xs text-gray-600">
                          <strong>Technologies:</strong> {Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
        
      case 2: // Modern Minimal
        return (
          <div className="bg-white p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Header */}
            <div className="text-center mb-3">
              <h1 className="font-light text-gray-900 text-lg tracking-wide">Sarah Chen</h1>
              <p className="text-gray-600 text-sm font-light">UX Designer</p>
              <div className="flex justify-center space-x-3 text-gray-500 text-xs mt-2">
                <span>sarah@email.com</span>
                <span>•</span>
                <span>(555) 987-6543</span>
              </div>
            </div>
            
            {/* About */}
            <div className="mb-3">
              <p className="text-gray-700 text-xs leading-relaxed">
                Creative UX designer with 5+ years of experience crafting intuitive digital experiences.
              </p>
            </div>
            
            {/* Experience */}
            <div className="mb-3">
              <h2 className="font-medium text-gray-900 text-sm mb-2 tracking-wide">Experience</h2>
              <div className="space-y-2">
                <div>
                  <h3 className="font-medium text-gray-800">Senior UX Designer</h3>
                  <p className="text-gray-600 text-xs">Design Studio • 2021 - Present</p>
                  <p className="text-gray-700 text-xs mt-1">Led design for 15+ digital products, increasing user engagement by 35%</p>
                </div>
              </div>
            </div>
            
            {/* Skills */}
            <div>
              <h2 className="font-medium text-gray-900 text-sm mb-2 tracking-wide">Skills</h2>
              <div className="flex flex-wrap gap-1">
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">Figma</span>
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">Sketch</span>
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">Prototyping</span>
              </div>
            </div>
          </div>
        );
        
      case 3: // Corporate Clean
        return (
          <div className="bg-white p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Header with colored accent */}
            <div className="border-l-4 border-blue-600 pl-3 mb-3">
              <h1 className="font-bold text-gray-900 text-sm">MICHAEL THOMPSON</h1>
              <p className="text-blue-600 font-medium text-xs">EXECUTIVE DIRECTOR</p>
              <div className="text-gray-600 text-xs mt-1 space-y-0.5">
                <p>michael.thompson@corporate.com | (555) 123-0000</p>
                <p>LinkedIn: /in/mthompson | New York, NY</p>
              </div>
            </div>
            
            {/* Professional Summary */}
            <div className="mb-3">
              <h2 className="font-bold text-blue-600 text-xs mb-1">PROFESSIONAL SUMMARY</h2>
              <p className="text-gray-700 text-xs leading-relaxed">
                Results-driven executive with 15+ years of leadership experience in Fortune 500 companies.
              </p>
            </div>
            
            {/* Core Competencies */}
            <div className="mb-3">
              <h2 className="font-bold text-blue-600 text-xs mb-1">CORE COMPETENCIES</h2>
              <div className="grid grid-cols-2 gap-x-2 text-xs">
                <span>• Strategic Planning</span>
                <span>• Team Leadership</span>
                <span>• P&L Management</span>
                <span>• Operations</span>
              </div>
            </div>
            
            {/* Experience */}
            <div>
              <h2 className="font-bold text-blue-600 text-xs mb-1">PROFESSIONAL EXPERIENCE</h2>
              <div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">Executive Director</span>
                  <span className="text-gray-600">2018-Present</span>
                </div>
                <p className="text-gray-700 font-medium">Global Corp | New York, NY</p>
                <ul className="text-gray-600 text-xs ml-2 mt-0.5 space-y-0.5">
                  <li>• Managed $50M+ annual budget</li>
                  <li>• Led 200+ person organization</li>
                </ul>
              </div>
            </div>
          </div>
        );
        
      case 4: // Creative Timeline
        return (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Creative Header */}
            <div className="text-center mb-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-2"></div>
              <h1 className="font-bold text-gray-900 text-sm">ALEX RIVERA</h1>
              <p className="text-purple-600 font-medium text-xs">Creative Director</p>
              <p className="text-gray-600 text-xs">alex.rivera@creative.com • Portfolio: alexrivera.design</p>
            </div>
            
            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-300 to-pink-300"></div>
              
              <div className="space-y-2 ml-6">
                <div className="relative">
                  <div className="absolute -left-7 w-2 h-2 bg-purple-500 rounded-full top-1"></div>
                  <div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-800">Creative Director</span>
                      <span className="text-gray-500">2022-Now</span>
                    </div>
                    <p className="text-purple-600 text-xs">Brandworks Agency</p>
                    <p className="text-gray-700 text-xs">Led creative campaigns for 50+ brands</p>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-7 w-2 h-2 bg-pink-500 rounded-full top-1"></div>
                  <div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-800">Senior Designer</span>
                      <span className="text-gray-500">2019-2022</span>
                    </div>
                    <p className="text-pink-600 text-xs">Design Co.</p>
                    <p className="text-gray-700 text-xs">Increased client satisfaction by 40%</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Skills with creative layout */}
            <div className="mt-3">
              <h2 className="font-bold text-gray-800 text-xs mb-1">EXPERTISE</h2>
              <div className="grid grid-cols-3 gap-1 text-center">
                <div className="bg-white/60 rounded px-1 py-0.5">
                  <p className="text-purple-600 font-bold text-xs">95%</p>
                  <p className="text-gray-700 text-xs">Photoshop</p>
                </div>
                <div className="bg-white/60 rounded px-1 py-0.5">
                  <p className="text-pink-600 font-bold text-xs">90%</p>
                  <p className="text-gray-700 text-xs">Illustrator</p>
                </div>
                <div className="bg-white/60 rounded px-1 py-0.5">
                  <p className="text-purple-600 font-bold text-xs">85%</p>
                  <p className="text-gray-700 text-xs">After Effects</p>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 5: // Senior Modern (Executive Premium)
        return (
          <div className="bg-gradient-to-br from-slate-50 to-gray-50 p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Premium Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-2 rounded mb-3 -mx-1">
              <h1 className="font-bold text-sm">{(resumeData.name || 'JOHN DOE').toUpperCase()}</h1>
              <p className="text-slate-200 text-xs">
                {resumeData.experience && resumeData.experience[0]?.title 
                  ? resumeData.experience[0].title.toUpperCase() 
                  : 'SOFTWARE ENGINEER'}
              </p>
              <div className="flex flex-wrap gap-2 text-slate-300 text-xs mt-1">
                {resumeData.contact?.email && <span>{resumeData.contact.email}</span>}
                {resumeData.contact?.phone && <span>{resumeData.contact.phone}</span>}
                {resumeData.contact?.location && <span>{resumeData.contact.location}</span>}
              </div>
            </div>
            
            {/* Executive Summary */}
            {resumeData.summary && (
              <div className="mb-3 bg-white p-2 rounded shadow-sm border-l-4 border-slate-600">
                <h2 className="font-bold text-slate-800 text-xs mb-1 flex items-center">
                  <div className="w-1 h-1 bg-slate-600 rounded-full mr-1"></div>
                  EXECUTIVE SUMMARY
                </h2>
                <p className="text-gray-700 text-xs leading-relaxed">
                  {resumeData.summary.length > 120 ? resumeData.summary.substring(0, 120) + '...' : resumeData.summary}
                </p>
              </div>
            )}
            
            {/* Core Competencies */}
            {resumeData.skills && resumeData.skills.length > 0 && (
              <div className="mb-3 bg-white p-2 rounded shadow-sm">
                <h2 className="font-bold text-slate-800 text-xs mb-1 flex items-center">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mr-1"></div>
                  CORE COMPETENCIES
                </h2>
                <div className="grid grid-cols-2 gap-1">
                  {(Array.isArray(resumeData.skills) ? resumeData.skills : resumeData.skills.split(',').map((s: string) => s.trim())).slice(0, 4).map((skill: string, idx: number) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded px-1 py-0.5 text-center">
                      <span className="text-xs font-medium text-slate-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Professional Experience */}
            {resumeData.experience && resumeData.experience.length > 0 && (
              <div>
                <h2 className="font-bold text-slate-800 text-xs mb-1 flex items-center">
                  <div className="w-1 h-1 bg-green-600 rounded-full mr-1"></div>
                  PROFESSIONAL EXPERIENCE
                </h2>
                <div className="bg-white p-2 rounded shadow-sm">
                  {resumeData.experience.slice(0, 1).map((exp: any, idx: number) => (
                    <div key={idx}>
                      <div className="bg-slate-50 p-1 rounded mb-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xs font-bold text-slate-900">{exp.title}</h3>
                            <p className="text-xs font-semibold text-slate-700">{exp.company}</p>
                          </div>
                          <span className="bg-slate-800 text-white px-1 py-0.5 rounded text-xs">{exp.dates || exp.duration}</span>
                        </div>
                      </div>
                      {exp.description && Array.isArray(exp.description) && (
                        <ul className="text-slate-600 text-xs ml-1 mt-1 space-y-0.5">
                          {exp.description.slice(0, 2).map((point: string, i: number) => (
                            <li key={i} className="flex items-start">
                              <span className="text-slate-600 mr-1 font-bold">▸</span>
                              <span>{point.length > 50 ? point.substring(0, 50) + '...' : point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
        
      case 6: // Tech Specialist
        return (
          <div className="bg-white p-3 text-xs leading-tight h-full overflow-hidden font-mono">
            {/* Header */}
            <div className="border-l-2 border-green-500 pl-2 mb-3">
              <h1 className="font-bold text-gray-900 text-sm">DAVID KUMAR</h1>
              <p className="text-green-600 font-medium text-xs">Senior Software Engineer</p>
              <div className="text-gray-600 text-xs mt-1">
                <p>david.kumar@tech.com | github.com/dkumar</p>
              </div>
            </div>
            
            {/* Tech Skills */}
            <div className="mb-3">
              <h2 className="font-bold text-gray-800 text-xs mb-1 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                TECHNICAL SKILLS
              </h2>
              <div className="bg-gray-50 p-2 rounded">
                <div className="grid grid-cols-3 gap-1 text-xs">
                  <span className="bg-blue-100 text-blue-700 px-1 rounded">React</span>
                  <span className="bg-yellow-100 text-yellow-700 px-1 rounded">Node.js</span>
                  <span className="bg-green-100 text-green-700 px-1 rounded">Python</span>
                </div>
              </div>
            </div>
            
            {/* Experience */}
            <div className="mb-2">
              <h2 className="font-bold text-gray-800 text-xs mb-1 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                EXPERIENCE
              </h2>
              <div className="space-y-1">
                <div>
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-800">Senior Developer</span>
                    <span className="text-gray-500">2021-Now</span>
                  </div>
                  <p className="text-gray-600">TechStart Inc.</p>
                  <p className="text-gray-700 text-xs">Built scalable microservices handling 1M+ requests/day</p>
                </div>
              </div>
            </div>
            
            {/* Projects */}
            <div>
              <h2 className="font-bold text-gray-800 text-xs mb-1 flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                PROJECTS
              </h2>
              <p className="text-gray-700 text-xs">E-commerce Platform • API Gateway • Real-time Chat</p>
            </div>
          </div>
        );
        
      case 7: // Sales Executive
        return (
          <div className="bg-white p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Header */}
            <div className="text-center mb-3 border-b-2 border-blue-500 pb-2">
              <h1 className="font-bold text-gray-900 text-sm">JENNIFER MARTINEZ</h1>
              <p className="text-blue-600 font-semibold text-xs">SENIOR SALES EXECUTIVE</p>
              <p className="text-gray-600 text-xs">j.martinez@sales.com • (555) 789-0123</p>
            </div>
            
            {/* Performance Metrics */}
            <div className="mb-3">
              <h2 className="font-bold text-blue-600 text-xs mb-1">KEY ACHIEVEMENTS</h2>
              <div className="grid grid-cols-3 gap-1 text-center">
                <div className="bg-blue-50 p-1 rounded">
                  <p className="font-bold text-blue-700">150%</p>
                  <p className="text-gray-600 text-xs">Quota</p>
                </div>
                <div className="bg-green-50 p-1 rounded">
                  <p className="font-bold text-green-700">$2.5M</p>
                  <p className="text-gray-600 text-xs">Revenue</p>
                </div>
                <div className="bg-orange-50 p-1 rounded">
                  <p className="font-bold text-orange-700">#1</p>
                  <p className="text-gray-600 text-xs">Rep</p>
                </div>
              </div>
            </div>
            
            {/* Experience */}
            <div className="mb-2">
              <h2 className="font-bold text-blue-600 text-xs mb-1">SALES EXPERIENCE</h2>
              <div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">Senior Sales Executive</span>
                  <span className="text-gray-500">2020-Present</span>
                </div>
                <p className="text-blue-700 font-medium">SalesForce Pro</p>
                <ul className="text-gray-600 text-xs ml-2 mt-0.5">
                  <li>• Exceeded quota by 150% for 3 years</li>
                  <li>• Generated $2.5M+ in new revenue</li>
                </ul>
              </div>
            </div>
            
            {/* Skills */}
            <div>
              <h2 className="font-bold text-blue-600 text-xs mb-1">CORE COMPETENCIES</h2>
              <div className="flex flex-wrap gap-1">
                <span className="bg-gray-100 text-gray-700 px-1 py-0.5 rounded text-xs">B2B Sales</span>
                <span className="bg-gray-100 text-gray-700 px-1 py-0.5 rounded text-xs">CRM</span>
                <span className="bg-gray-100 text-gray-700 px-1 py-0.5 rounded text-xs">Negotiation</span>
              </div>
            </div>
          </div>
        );
        
      case 8: // Creative Portfolio
        return (
          <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 p-3 text-xs leading-tight h-full overflow-hidden">
            {/* Creative Header */}
            <div className="text-center mb-3">
              <div className="flex justify-center space-x-1 mb-2">
                <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                <div className="w-3 h-3 bg-indigo-400 rounded-full"></div>
              </div>
              <h1 className="font-bold text-gray-900 text-sm tracking-wide">MAYA PATEL</h1>
              <p className="text-purple-600 font-medium text-xs">Creative Director</p>
              <p className="text-gray-600 text-xs">maya@creative.studio • behance.com/mayapatel</p>
            </div>
            
            {/* Portfolio Highlights */}
            <div className="mb-3">
              <h2 className="font-bold text-gray-800 text-xs mb-1">PORTFOLIO HIGHLIGHTS</h2>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-4 bg-gradient-to-r from-pink-400 to-purple-400 rounded"></div>
                  <p className="text-gray-700 text-xs">Brand Identity • Nike Campaign</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-4 bg-gradient-to-r from-purple-400 to-indigo-400 rounded"></div>
                  <p className="text-gray-700 text-xs">UI/UX Design • E-commerce App</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-4 bg-gradient-to-r from-indigo-400 to-pink-400 rounded"></div>
                  <p className="text-gray-700 text-xs">Art Direction • Magazine Layout</p>
                </div>
              </div>
            </div>
            
            {/* Experience */}
            <div className="mb-2">
              <h2 className="font-bold text-gray-800 text-xs mb-1">EXPERIENCE</h2>
              <div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">Creative Director</span>
                  <span className="text-gray-500">2021-Now</span>
                </div>
                <p className="text-purple-600 font-medium">Design Collective</p>
                <p className="text-gray-700 text-xs">Led creative campaigns for 25+ global brands</p>
              </div>
            </div>
            
            {/* Awards */}
            <div>
              <h2 className="font-bold text-gray-800 text-xs mb-1">AWARDS</h2>
              <p className="text-gray-700 text-xs">🏆 Cannes Lions Gold • 🎨 D&AD Pencil • ⭐ Webby Winner</p>
            </div>
          </div>
        );
        
      default:
        return (
          <div className="bg-gray-100 h-full flex items-center justify-center">
            <p className="text-gray-500 text-xs">Template Preview</p>
          </div>
        );
    }
  };

  return (
    <div className={`template-preview ${className} rounded-xl overflow-hidden shadow-sm border border-gray-200`}>
      {getTemplatePreview(templateId)}
    </div>
  );
};

export default TemplatePreview;