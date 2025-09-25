import React from 'react';
import '../styles/pdf-optimized.css';

interface PDFOptimizedResumeProps {
  data: any;
  className?: string;
}

const PDFOptimizedResume: React.FC<PDFOptimizedResumeProps> = ({ 
  data, 
  className = '' 
}) => {
  if (!data) return null;

  const isSeniorModern = data.style === 'senior-modern' || 
    (data.templateName && data.templateName.includes('Senior Modern'));
  
  // Determine if this should be multi-page based on content
  const originalPageCount = data.originalPageCount || 1;
  const isMultiPage = originalPageCount > 1 || 
    (data.experience?.length > 3) || 
    (data.summary?.length > 300 && data.experience?.length > 2);

  const containerClass = `pdf-resume-container ${isMultiPage ? 'pdf-multi-page' : ''} ${className}`;

  if (isSeniorModern) {
    return (
      <div id="resume-content" className={containerClass}>
        {/* Header Section */}
        <div className="pdf-section pdf-no-break">
          <h1 className="pdf-text-center pdf-font-bold pdf-text-black">
            {data.name || 'Your Name'}
          </h1>
          <div className="pdf-contact">
            {data.contact?.email && <span className="pdf-contact-item">{data.contact.email}</span>}
            {data.contact?.phone && (
              <>
                <span className="pdf-contact-separator">•</span>
                <span className="pdf-contact-item">{data.contact.phone}</span>
              </>
            )}
            {data.contact?.location && (
              <>
                <span className="pdf-contact-separator">•</span>
                <span className="pdf-contact-item">{data.contact.location}</span>
              </>
            )}
            {data.contact?.linkedin && (
              <>
                <span className="pdf-contact-separator">•</span>
                <span className="pdf-contact-item">{data.contact.linkedin}</span>
              </>
            )}
          </div>
        </div>

        {/* Executive Summary */}
        {data.summary && (
          <div className="pdf-section pdf-no-break">
            <h2 className="pdf-section-title">EXECUTIVE SUMMARY</h2>
            <p className="pdf-text-justify pdf-text-gray-dark">{data.summary}</p>
          </div>
        )}

        {/* Core Competencies */}
        {data.skills && data.skills.length > 0 && (
          <div className="pdf-section">
            <h2 className="pdf-section-title">CORE COMPETENCIES</h2>
            <div className="pdf-skills-inline">
              {(Array.isArray(data.skills) ? data.skills : data.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
                <span key={idx} className="pdf-skill">{skill.trim()}</span>
              ))}
            </div>
          </div>
        )}

        {/* Professional Experience */}
        {data.experience && data.experience.length > 0 && (
          <div className="pdf-section">
            <h2 className="pdf-section-title">PROFESSIONAL EXPERIENCE</h2>
            {data.experience.map((exp: any, idx: number) => (
              <div key={idx} className="pdf-experience-item pdf-no-break">
                <div className="pdf-experience-header">
                  <div className="pdf-flex-left">
                    <div className="pdf-job-title">{exp.title}</div>
                    <div className="pdf-company-name">{exp.company}</div>
                    {exp.location && (
                      <div className="pdf-text-gray" style={{ fontSize: '9pt' }}>
                        {exp.location}
                      </div>
                    )}
                  </div>
                  <div className="pdf-job-dates">{exp.dates || exp.duration}</div>
                </div>
                
                {exp.description && Array.isArray(exp.description) && (
                  <div className="pdf-job-description">
                    <ul>
                      {exp.description.map((point: string, i: number) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <div className="pdf-section">
            <h2 className="pdf-section-title">EDUCATION</h2>
            {data.education.map((edu: any, idx: number) => (
              <div key={idx} className="pdf-education-item pdf-no-break">
                <div className="pdf-flex-between">
                  <div className="pdf-flex-left">
                    <div className="pdf-degree">{edu.degree}</div>
                    <div className="pdf-university">{edu.university || edu.institution}</div>
                    {edu.location && (
                      <div className="pdf-text-gray" style={{ fontSize: '9pt' }}>
                        {edu.location}
                      </div>
                    )}
                  </div>
                  <div className="pdf-education-date">{edu.dates || edu.year}</div>
                </div>
                {edu.gpa && (
                  <div className="pdf-text-gray" style={{ fontSize: '9pt', marginTop: '2pt' }}>
                    GPA: {edu.gpa}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {data.certifications && data.certifications.length > 0 && (
          <div className="pdf-section">
            <h2 className="pdf-section-title">CERTIFICATIONS</h2>
            <div className="pdf-grid-2">
              {data.certifications.map((cert: any, idx: number) => {
                let certName = '';
                let certDate = '';
                
                if (typeof cert === 'string') {
                  certName = cert;
                } else if (cert && typeof cert === 'object') {
                  certName = cert.name || cert.title || String(cert);
                  certDate = cert.date || '';
                } else {
                  certName = String(cert);
                }

                return (
                  <div key={idx} className="pdf-cert-item pdf-no-break">
                    <div className="pdf-font-medium">{certName}</div>
                    {certDate && (
                      <div className="pdf-text-gray" style={{ fontSize: '8pt' }}>
                        {certDate}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Projects */}
        {data.projects && data.projects.length > 0 && (
          <div className="pdf-section">
            <h2 className="pdf-section-title">KEY PROJECTS</h2>
            {data.projects.map((project: any, idx: number) => (
              <div key={idx} className="pdf-no-break" style={{ marginBottom: '8pt', paddingLeft: '4pt', borderLeft: '2pt solid #ccc' }}>
                <div className="pdf-font-semibold pdf-text-black" style={{ fontSize: '11pt' }}>
                  {project.name}
                </div>
                {project.description && (
                  <p className="pdf-text-gray-dark" style={{ fontSize: '9pt', marginBottom: '4pt' }}>
                    {project.description}
                  </p>
                )}
                {project.technologies && (
                  <div className="pdf-skills-inline" style={{ fontSize: '8pt' }}>
                    <span className="pdf-font-medium">Technologies: </span>
                    {(Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',').map((t: string) => t.trim())).map((tech: string, techIdx: number) => (
                      <span key={techIdx} className="pdf-skill">{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Classic Professional Template
  return (
    <div id="resume-content" className={containerClass}>
      {/* Header Section */}
      <div className="pdf-section pdf-no-break">
        <h1 className="pdf-text-center pdf-font-bold pdf-text-black">
          {data.name || 'Your Name'}
        </h1>
        <div className="pdf-contact">
          {data.contact?.email && <span className="pdf-contact-item">{data.contact.email}</span>}
          {data.contact?.phone && (
            <>
              <span className="pdf-contact-separator">•</span>
              <span className="pdf-contact-item">{data.contact.phone}</span>
            </>
          )}
          {data.contact?.location && (
            <>
              <span className="pdf-contact-separator">•</span>
              <span className="pdf-contact-item">{data.contact.location}</span>
            </>
          )}
          {data.contact?.linkedin && (
            <>
              <span className="pdf-contact-separator">•</span>
              <span className="pdf-contact-item">{data.contact.linkedin}</span>
            </>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {data.summary && (
        <div className="pdf-section pdf-no-break">
          <h2 className="pdf-section-title">PROFESSIONAL SUMMARY</h2>
          <p className="pdf-text-justify pdf-text-gray-dark">{data.summary}</p>
        </div>
      )}

      <div className="pdf-grid-2">
        {/* Left Column */}
        <div>
          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <div className="pdf-section">
              <h2 className="pdf-subsection-title">SKILLS</h2>
              <div className="pdf-skills-grid">
                {(Array.isArray(data.skills) ? data.skills : data.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
                  <div key={idx} className="pdf-skill-item">{skill.trim()}</div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <div className="pdf-section">
              <h2 className="pdf-subsection-title">EDUCATION</h2>
              {data.education.map((edu: any, idx: number) => (
                <div key={idx} className="pdf-education-item pdf-no-break">
                  <div className="pdf-degree">{edu.degree}</div>
                  <div className="pdf-university">{edu.university || edu.institution}</div>
                  <div className="pdf-text-gray" style={{ fontSize: '9pt' }}>
                    {edu.dates || edu.year}
                    {edu.location && ` • ${edu.location}`}
                  </div>
                  {edu.gpa && (
                    <div className="pdf-text-gray" style={{ fontSize: '9pt' }}>
                      GPA: {edu.gpa}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {data.certifications && data.certifications.length > 0 && (
            <div className="pdf-section">
              <h2 className="pdf-subsection-title">CERTIFICATIONS</h2>
              {data.certifications.map((cert: any, idx: number) => {
                let certName = '';
                let certDate = '';
                
                if (typeof cert === 'string') {
                  certName = cert;
                } else if (cert && typeof cert === 'object') {
                  certName = cert.name || cert.title || String(cert);
                  certDate = cert.date || '';
                } else {
                  certName = String(cert);
                }

                return (
                  <div key={idx} className="pdf-cert-item pdf-no-break">
                    <div className="pdf-font-medium">{certName}</div>
                    {certDate && (
                      <div className="pdf-text-gray" style={{ fontSize: '8pt' }}>
                        {certDate}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column - Experience */}
        <div>
          {data.experience && data.experience.length > 0 && (
            <div className="pdf-section">
              <h2 className="pdf-subsection-title">PROFESSIONAL EXPERIENCE</h2>
              {data.experience.map((exp: any, idx: number) => (
                <div key={idx} className="pdf-experience-item pdf-no-break">
                  <div className="pdf-experience-header">
                    <div className="pdf-job-title">{exp.title}</div>
                    <div className="pdf-company-name">{exp.company}</div>
                    <div className="pdf-job-dates">{exp.dates || exp.duration}</div>
                  </div>
                  
                  {exp.location && (
                    <div className="pdf-text-gray" style={{ fontSize: '9pt', marginBottom: '2pt' }}>
                      {exp.location}
                    </div>
                  )}
                  
                  {exp.description && Array.isArray(exp.description) && (
                    <div className="pdf-job-description">
                      <ul>
                        {exp.description.map((point: string, i: number) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <div className="pdf-section">
              <h2 className="pdf-subsection-title">KEY PROJECTS</h2>
              {data.projects.map((project: any, idx: number) => (
                <div key={idx} className="pdf-no-break" style={{ marginBottom: '8pt', paddingLeft: '4pt', borderLeft: '2pt solid #ccc' }}>
                  <div className="pdf-font-semibold pdf-text-black" style={{ fontSize: '11pt' }}>
                    {project.name}
                  </div>
                  {project.description && (
                    <p className="pdf-text-gray-dark" style={{ fontSize: '9pt', marginBottom: '4pt' }}>
                      {project.description}
                    </p>
                  )}
                  {project.technologies && (
                    <div className="pdf-skills-inline" style={{ fontSize: '8pt' }}>
                      <span className="pdf-font-medium">Tech: </span>
                      {(Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',').map((t: string) => t.trim())).map((tech: string, techIdx: number) => (
                        <span key={techIdx} className="pdf-skill">{tech}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PDFOptimizedResume;