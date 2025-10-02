import React from 'react';

interface FinalResumePreviewProps {
  data: any;
}

const FinalResumePreview: React.FC<FinalResumePreviewProps> = ({ data }) => {
  if (!data) return null;

  const isSeniorModern = data.style === 'senior-modern' || 
    (data.templateName && data.templateName.includes('Senior Modern'));
  
  // Determine if this should be multi-page based on content and original structure
  const originalPageCount = data.originalPageCount || 1;
  const hasProjects = data.projects && data.projects.length > 0;
  const isMultiPage = originalPageCount > 1 ||
    (data.experience?.length > 3) ||
    (data.summary?.length > 300 && data.experience?.length > 2) ||
    hasProjects; // Force multi-page if projects exist

  console.log('📄 [FinalResumePreview] Rendering:', {
    originalPageCount,
    isMultiPage,
    hasProjects,
    projectsCount: data.projects?.length || 0,
    experienceCount: data.experience?.length || 0,
    summaryLength: data.summary?.length || 0
  });

  if (isSeniorModern) {
    if (!isMultiPage) {
      // Single Page Senior Modern Layout
      return (
        <div className="bg-white mx-auto pdf-friendly" style={{ width: '210mm', minHeight: '297mm', padding: '20mm' }}>
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{data.name || 'Your Name'}</h1>
            <div className="flex flex-wrap gap-3 text-sm text-gray-600 border-b-2 border-gray-800 pb-2">
              {data.contact?.email && <span>{data.contact.email}</span>}
              {data.contact?.phone && <span>|</span>}
              {data.contact?.phone && <span>{data.contact.phone}</span>}
              {data.contact?.location && <span>|</span>}
              {data.contact?.location && <span>{data.contact.location}</span>}
              {data.contact?.linkedin && <span>|</span>}
              {data.contact?.linkedin && <span>LinkedIn: {data.contact.linkedin}</span>}
            </div>
          </div>

          {/* Compact Executive Summary */}
          {data.summary && (
            <div className="mb-5">
              <h2 className="text-lg font-bold text-gray-800 mb-3 text-center bg-gray-100 py-1.5 uppercase tracking-wider">
                EXECUTIVE SUMMARY
              </h2>
              <p className="text-gray-700 leading-relaxed text-justify text-sm">{data.summary}</p>
            </div>
          )}

          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Skills */}
            <div>
              {data.skills && data.skills.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-base font-bold text-gray-800 mb-3 text-center bg-gray-100 py-1 uppercase tracking-wider">
                    SKILLS
                  </h2>
                  <div className="space-y-1">
                    {(Array.isArray(data.skills) ? data.skills : data.skills.split(',').map((s: string) => s.trim())).slice(0, 8).map((skill: string, idx: number) => (
                      <div key={idx} className="text-xs text-gray-700 border-l-2 border-gray-400 pl-2">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Center & Right Columns - Experience */}
            <div className="col-span-2">
              {data.experience && data.experience.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-base font-bold text-gray-800 mb-3 text-center bg-gray-100 py-1 uppercase tracking-wider">
                    EXPERIENCE
                  </h2>
                  <div className="space-y-4">
                    {data.experience.slice(0, 2).map((exp: any, idx: number) => (
                      <div key={idx} className="experience-item no-page-break">
                        <div className="flex justify-between items-start mb-2 border-b border-gray-200 pb-1">
                          <div>
                            <h3 className="text-sm font-bold text-gray-900">{exp.title}</h3>
                            <p className="text-sm font-semibold text-gray-700">{exp.company}</p>
                          </div>
                          <span className="bg-gray-800 text-white px-2 py-1 rounded text-xs font-medium">
                            {exp.dates || exp.duration}
                          </span>
                        </div>
                        {exp.description && Array.isArray(exp.description) && (
                          <ul className="space-y-1">
                            {exp.description.slice(0, 3).map((point: string, i: number) => (
                              <li key={i} className="text-xs text-gray-700 leading-relaxed flex items-start">
                                <span className="text-gray-600 mr-2 font-bold">▸</span>
                                <span className="flex-1">{point}</span>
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
          </div>

          {/* Bottom Section - Education & Certifications */}
          <div className="grid grid-cols-2 gap-6 mt-6">
            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-gray-800 mb-3 text-center bg-gray-100 py-1 uppercase tracking-wider">
                  EDUCATION
                </h2>
                <div className="space-y-2">
                  {data.education.slice(0, 2).map((edu: any, idx: number) => (
                    <div key={idx} className="education-item no-page-break border-b border-gray-200 pb-2">
                      <h3 className="text-sm font-bold text-gray-900">{edu.degree}</h3>
                      <p className="text-xs text-gray-700">{edu.university || edu.institution}</p>
                      <p className="text-xs text-gray-600">{edu.dates || edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-gray-800 mb-3 text-center bg-gray-100 py-1 uppercase tracking-wider">
                  CERTIFICATIONS
                </h2>
                <div className="space-y-1">
                  {data.certifications.slice(0, 4).map((cert: any, idx: number) => {
                    let certName = '';
                    if (typeof cert === 'string') {
                      certName = cert;
                    } else if (cert && typeof cert === 'object') {
                      certName = cert.name || cert.title || String(cert);
                    } else {
                      certName = String(cert);
                    }

                    return (
                      <div key={idx} className="text-xs text-gray-700 border-l-2 border-orange-400 pl-2">
                        {certName}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Multi-Page Senior Modern Layout
    return (
      <div className="bg-gray-100 space-y-8">
        {/* Page 1 */}
        <div className="bg-white mx-auto pdf-friendly" style={{ width: '210mm', minHeight: '297mm', padding: '20mm' }}>
          {/* Header */}
          <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{data.name || 'Your Name'}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 border-b-2 border-gray-800 pb-3">
            {data.contact?.email && <span>{data.contact.email}</span>}
            {data.contact?.phone && <span>|</span>}
            {data.contact?.phone && <span>{data.contact.phone}</span>}
            {data.contact?.location && <span>|</span>}
            {data.contact?.location && <span>{data.contact.location}</span>}
            {data.contact?.linkedin && <span>|</span>}
            {data.contact?.linkedin && <span>LinkedIn: {data.contact.linkedin}</span>}
          </div>
        </div>

        {/* Executive Summary */}
        {data.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center bg-gray-100 py-2 uppercase tracking-wider">
              EXECUTIVE SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify">{data.summary}</p>
          </div>
        )}

        {/* Core Competencies */}
        {data.skills && data.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center bg-gray-100 py-2 uppercase tracking-wider">
              CORE COMPETENCIES
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {(Array.isArray(data.skills) ? data.skills : data.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
                <div key={idx} className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-center">
                  <span className="text-sm font-medium text-gray-700">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Professional Experience */}
        {data.experience && data.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center bg-gray-100 py-2 uppercase tracking-wider">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="space-y-6">
              {data.experience.map((exp: any, idx: number) => (
                <div key={idx}>
                  <div className="flex justify-between items-start mb-3 border-b border-gray-300 pb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{exp.title}</h3>
                      <p className="text-base font-semibold text-gray-700">{exp.company}</p>
                      {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                    </div>
                    <div className="text-right">
                      <span className="bg-gray-800 text-white px-3 py-1 rounded text-sm font-medium">
                        {exp.dates || exp.duration}
                      </span>
                    </div>
                  </div>
                  {exp.description && Array.isArray(exp.description) && (
                    <ul className="space-y-2">
                      {exp.description.map((point: string, i: number) => (
                        <li key={i} className="text-gray-700 leading-relaxed flex items-start">
                          <span className="text-gray-600 mr-3 font-bold">▸</span>
                          <span className="flex-1">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center bg-gray-100 py-2 uppercase tracking-wider">
              EDUCATION
            </h2>
            <div className="space-y-4">
              {data.education.map((edu: any, idx: number) => (
                <div key={idx} className="flex justify-between items-start border-b border-gray-200 pb-2">
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-700 font-medium">{edu.university || edu.institution}</p>
                    {edu.location && <p className="text-gray-600">{edu.location}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600 font-medium">{edu.dates || edu.year}</p>
                    {edu.gpa && <p className="text-gray-600 font-medium">GPA: {edu.gpa}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {data.projects && data.projects.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center bg-gray-100 py-2 uppercase tracking-wider">
              KEY PROJECTS
            </h2>
            <div className="space-y-4">
              {data.projects.map((project: any, idx: number) => (
                <div key={idx} className="project-item no-page-break border-l-4 border-indigo-500 pl-4">
                  <h3 className="font-bold text-gray-900 mb-2">{project.name}</h3>
                  {project.description && (
                    <p className="text-gray-700 leading-relaxed mb-2">{project.description}</p>
                  )}
                  {project.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',').map((t: string) => t.trim())).map((tech: string, techIdx: number) => (
                        <span key={techIdx} className="bg-indigo-100 text-indigo-800 text-sm px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {data.certifications && data.certifications.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center bg-gray-100 py-2 uppercase tracking-wider">
              CERTIFICATIONS
            </h2>
            <div className="grid grid-cols-2 gap-2">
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
                  <div key={idx} className="flex items-center border border-gray-200 rounded p-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full mr-3 flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="font-medium text-gray-700">{certName}</span>
                      {certDate && <div className="text-xs text-gray-500">{certDate}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        </div>
      </div>
    );
  }

  // Concise Classic Template
  if (!isMultiPage) {
    // Single Page Concise Classic
    return (
      <div className="bg-white mx-auto pdf-friendly" style={{ width: '210mm', minHeight: '297mm', padding: '20mm' }}>
        {/* Header */}
        <div className="text-center mb-6 border-b-2 border-gray-300 pb-3">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{data.name || 'Your Name'}</h1>
          <div className="flex justify-center items-center space-x-2 text-sm text-gray-600 flex-wrap">
            {data.contact?.email && <span>{data.contact.email}</span>}
            {data.contact?.email && data.contact?.phone && <span>•</span>}
            {data.contact?.phone && <span>{data.contact.phone}</span>}
            {data.contact?.phone && data.contact?.location && <span>•</span>}
            {data.contact?.location && <span>{data.contact.location}</span>}
            {data.contact?.location && data.contact?.linkedin && <span>•</span>}
            {data.contact?.linkedin && <span>LinkedIn: {data.contact.linkedin}</span>}
          </div>
        </div>

        {/* Professional Summary */}
        {data.summary && (
          <div className="mb-5">
            <h2 className="text-base font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify text-sm">{data.summary}</p>
          </div>
        )}

        <div className="grid grid-cols-4 gap-6">
          {/* Left Column - Skills */}
          <div>
            {data.skills && data.skills.length > 0 && (
              <div className="mb-5">
                <h2 className="text-base font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                  SKILLS
                </h2>
                <div className="space-y-1">
                  {(Array.isArray(data.skills) ? data.skills : data.skills.split(',').map((s: string) => s.trim())).slice(0, 8).map((skill: string, idx: number) => (
                    <span key={idx} className="text-xs text-gray-700 block">
                      • {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Center Columns - Experience */}
          <div className="col-span-2">
            {data.experience && data.experience.length > 0 && (
              <div className="mb-5">
                <h2 className="text-base font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                  EXPERIENCE
                </h2>
                <div className="space-y-4">
                  {data.experience.slice(0, 2).map((exp: any, idx: number) => (
                    <div key={idx}>
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-gray-900">{exp.title}</h3>
                          <p className="text-sm font-medium text-gray-800">{exp.company}</p>
                        </div>
                        <div className="text-right ml-3">
                          <span className="text-xs text-gray-600 font-medium">{exp.dates || exp.duration}</span>
                        </div>
                      </div>
                      {exp.description && Array.isArray(exp.description) && (
                        <ul className="space-y-0.5 mt-1">
                          {exp.description.slice(0, 3).map((point: string, i: number) => (
                            <li key={i} className="text-xs text-gray-700 leading-relaxed pl-3">• {point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Education & Certifications */}
          <div>
            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div className="mb-5">
                <h2 className="text-base font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                  EDUCATION
                </h2>
                <div className="space-y-2">
                  {data.education.slice(0, 1).map((edu: any, idx: number) => (
                    <div key={idx}>
                      <div className="text-sm font-semibold text-gray-900">{edu.degree}</div>
                      <div className="text-xs text-gray-700">{edu.university || edu.institution}</div>
                      <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                  CERTS
                </h2>
                <div className="space-y-0.5">
                  {data.certifications.slice(0, 3).map((cert: any, idx: number) => {
                    let certName = '';
                    if (typeof cert === 'string') {
                      certName = cert;
                    } else if (cert && typeof cert === 'object') {
                      certName = cert.name || cert.title || String(cert);
                    } else {
                      certName = String(cert);
                    }

                    return (
                      <span key={idx} className="text-xs text-gray-700 block">
                        • {certName}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Multi-Page Concise Classic
  return (
    <div className="bg-gray-100 space-y-8">
      {/* Page 1 */}
      <div className="bg-white mx-auto pdf-friendly" style={{ width: '210mm', minHeight: '297mm', padding: '20mm' }}>
        {/* Header */}
        <div className="text-center mb-8 border-b-2 border-gray-300 pb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{data.name || 'Your Name'}</h1>
        <div className="flex justify-center items-center space-x-2 text-gray-600 flex-wrap">
          {data.contact?.email && <span>{data.contact.email}</span>}
          {data.contact?.email && data.contact?.phone && <span>•</span>}
          {data.contact?.phone && <span>{data.contact.phone}</span>}
          {data.contact?.phone && data.contact?.location && <span>•</span>}
          {data.contact?.location && <span>{data.contact.location}</span>}
          {data.contact?.location && data.contact?.linkedin && <span>•</span>}
          {data.contact?.linkedin && <span>LinkedIn: {data.contact.linkedin}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.summary && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2 uppercase tracking-wider">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">{data.summary}</p>
        </div>
      )}

      {/* Core Skills */}
      {data.skills && data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2 uppercase tracking-wider">
            CORE SKILLS
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {(Array.isArray(data.skills) ? data.skills : data.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
              <span key={idx} className="text-gray-700 flex items-center">
                <span className="text-gray-500 mr-2">•</span>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Professional Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2 uppercase tracking-wider">
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-6">
            {data.experience.map((exp: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{exp.title}</h3>
                    <p className="font-medium text-gray-800">{exp.company}</p>
                    {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                  </div>
                  <div className="text-right ml-4">
                    <span className="text-gray-600 font-medium">{exp.dates || exp.duration}</span>
                  </div>
                </div>
                {exp.description && Array.isArray(exp.description) && (
                  <ul className="space-y-1 mt-2">
                    {exp.description.map((point: string, i: number) => (
                      <li key={i} className="text-gray-700 leading-relaxed pl-4">• {point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2 uppercase tracking-wider">
            EDUCATION
          </h2>
          <div className="space-y-3">
            {data.education.map((edu: any, idx: number) => (
              <div key={idx} className="flex justify-between items-start">
                <div>
                  <div className="font-semibold text-gray-900">{edu.degree}</div>
                  <div className="text-gray-700">{edu.university || edu.institution}</div>
                  {edu.location && <div className="text-sm text-gray-600">{edu.location}</div>}
                </div>
                <div className="text-right">
                  <div className="text-gray-600">{edu.year || edu.dates}</div>
                  {edu.gpa && <div className="text-sm text-gray-600">GPA: {edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2 uppercase tracking-wider">
            KEY PROJECTS
          </h2>
          <div className="space-y-4">
            {data.projects.map((project: any, idx: number) => (
              <div key={idx}>
                <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
                {project.description && (
                  <p className="text-gray-700 leading-relaxed mb-2">{project.description}</p>
                )}
                {project.technologies && (
                  <div className="text-gray-600 text-sm">
                    <strong>Technologies:</strong> {Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2 uppercase tracking-wider">
            CERTIFICATIONS
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.certifications.map((cert: any, idx: number) => {
              let certName = '';
              if (typeof cert === 'string') {
                certName = cert;
              } else if (cert && typeof cert === 'object') {
                certName = cert.name || cert.title || String(cert);
              } else {
                certName = String(cert);
              }

              return (
                <span key={idx} className="text-gray-700 flex items-center">
                  <span className="text-gray-500 mr-2">•</span>
                  {certName}
                </span>
              );
            })}
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default FinalResumePreview;