
import { useEffect } from 'react';

// Helper function to trim content for Concise Classic template
const trimForConciseClassic = (sections: any) => {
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
    trimmed.experience = trimmed.experience.slice(0, 3).map((exp: any) => ({
      ...exp,
      description: Array.isArray(exp.description) ? exp.description.slice(0, 3) : exp.description
    }));
  }
  
  // Max 2 projects with 2 bullets each
  if (trimmed.projects && Array.isArray(trimmed.projects)) {
    trimmed.projects = trimmed.projects.slice(0, 2).map((project: any) => ({
      ...project,
      description: Array.isArray(project.description) ? project.description.slice(0, 2) : project.description
    }));
  }
  
  // Education - keep all but trim descriptions
  if (trimmed.education && Array.isArray(trimmed.education)) {
    trimmed.education = trimmed.education.map((edu: any) => ({
      university: edu.university || edu.institution,
      degree: edu.degree,
      year: edu.year || edu.dates
      // Remove GPA, honors, coursework details for concise version
    }));
  }
  
  // Certifications - keep all but preserve object structure for rendering
  if (trimmed.certifications && Array.isArray(trimmed.certifications)) {
    console.log('✂️ [trimForConciseClassic] Certifications preserved:', {
      count: trimmed.certifications.length,
      data: trimmed.certifications
    });
    // Keep original structure - don't convert to strings for Concise Classic
    // The rendering logic will handle both objects and strings
  } else {
    console.log('⚠️ [trimForConciseClassic] No certifications to preserve:', trimmed.certifications);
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
};

// Helper function to log section counts for debugging
const logSectionCounts = (data: any, templateName: string) => {
  const counts = {
    name: data.name ? 1 : 0,
    contact: data.contact ? Object.keys(data.contact).filter(k => data.contact[k]).length : 0,
    summary: data.summary ? 1 : 0,
    skills: Array.isArray(data.skills) ? data.skills.length : 0,
    experience: Array.isArray(data.experience) ? data.experience.length : 0,
    education: Array.isArray(data.education) ? data.education.length : 0,
    projects: Array.isArray(data.projects) ? data.projects.length : 0,
    certifications: Array.isArray(data.certifications) ? data.certifications.length : 0,
    publications: Array.isArray(data.publications) ? data.publications.length : 0,
    awards: Array.isArray(data.awards) ? data.awards.length : 0,
    coursework: Array.isArray(data.coursework) ? data.coursework.length : 0,
    volunteer: Array.isArray(data.volunteer) ? data.volunteer.length : 0,
    languages: Array.isArray(data.languages) ? data.languages.length : 0,
    patents: Array.isArray(data.patents) ? data.patents.length : 0
  };

  console.log(`📊 [${templateName}] Section counts:`, counts);
  console.log(`📊 [${templateName}] Source: ${data.source || 'unknown'}, Optimized: ${data.isOptimized || false}`);

  return counts;
};

const ResumeTemplate2 = ({ data }: { data: any }) => {
  if (!data) return null;

  // Debug: Log the incoming data structure
  console.log('📝 [ResumeTemplate2] Incoming data:', {
    dataExists: !!data,
    dataKeys: data ? Object.keys(data) : [],
    certificationsRaw: data?.certifications,
    certificationsType: typeof data?.certifications,
    certificationsIsArray: Array.isArray(data?.certifications),
    certificationsLength: data?.certifications?.length,
    dataStructure: data
  });

  // More detailed certification debugging
  if (data?.certifications) {
    console.log('🎓 [ResumeTemplate2] DETAILED CERTIFICATION DEBUG:', {
      certifications: data.certifications,
      firstCert: data.certifications[0],
      certCount: data.certifications.length,
      allCertTypes: data.certifications.map((c: any) => typeof c)
    });
  } else {
    console.log('🚫 [ResumeTemplate2] NO CERTIFICATIONS FOUND in data:', Object.keys(data || {}));
  }

  // Determine template style
  const isSeniorModern = data.style === 'senior-modern' ||
                         (data.name && data.name.includes('Senior Modern')) ||
                         (data.description && data.description.includes('Senior'));

  const isConciseClassic = data.style === 'concise-classic' ||
                          (data.name && data.name.includes('Concise Classic'));

  console.log('🎨 [ResumeTemplate2] Template style detection:', {
    dataStyle: data.style,
    dataName: data.name,
    dataDescription: data.description,
    isSeniorModern,
    isConciseClassic,
    willUseFallback: !isSeniorModern && !isConciseClassic
  });

  // Apply trimming for Concise Classic
  const processedData = isConciseClassic ? trimForConciseClassic(data) : data;

  // Log section counts for debugging (only when data changes)
  const templateName = isSeniorModern ? 'Senior Modern' : isConciseClassic ? 'Concise Classic' : 'Original';

  useEffect(() => {
    if (processedData) {
      logSectionCounts(processedData, templateName);
    }
  }, [processedData, templateName]);
  
  // Check if we should show the Gemini badge
  const shouldShowBadge = data.metadata?.source === 'gemini' && data.isOptimized === true;

  if (isSeniorModern) {
    return (
      <div className="w-full bg-gradient-to-br from-slate-50 to-gray-50" style={{ minHeight: 'auto', height: 'auto', overflow: 'visible' }}>
        {/* Gemini Badge for Senior Modern */}
        {shouldShowBadge && (
          <div className="absolute top-4 right-4 z-10">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
              ✨ AI Optimized
            </div>
          </div>
        )}
        {/* Senior Modern Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white px-8 py-8 mb-6">
          <h1 className="text-2xl font-bold mb-3 tracking-wide">{data.name}</h1>
          <div className="flex flex-wrap gap-6 text-sm text-slate-200">
            {data.contact?.email && <span>{data.contact.email}</span>}
            {data.contact?.phone && <span>{data.contact.phone}</span>}
            {data.contact?.location && <span>{data.contact.location}</span>}
            {data.contact?.linkedin && <span>LinkedIn: {data.contact.linkedin}</span>}
          </div>
        </div>

        <div className="px-8 pb-2 space-y-8">
          {/* Executive Summary */}
          {processedData.summary && (
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-slate-600">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>
                EXECUTIVE SUMMARY
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">{processedData.summary}</p>
            </div>
          )}

          {/* Core Competencies - Enhanced Skills Section */}
          {processedData.skills && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                CORE COMPETENCIES
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {(Array.isArray(processedData.skills) ? processedData.skills : processedData.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-center">
                    <span className="text-sm font-medium text-slate-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Professional Experience - Enhanced Layout */}
          {processedData?.experience && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-8">
                {processedData?.experience?.map((exp: any, idx: number) => (
                  <div key={idx} className="relative">
                    <div className="flex justify-between items-start mb-3 bg-slate-50 p-4 rounded-lg">
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-slate-900 mb-1">{exp.title}</h3>
                        <p className="text-sm font-semibold text-slate-700 mb-1">{exp.company}</p>
                        {exp.location && <p className="text-sm text-slate-600">{exp.location}</p>}
                      </div>
                      <div className="text-right">
                        <span className="bg-slate-800 text-white px-3 py-1 rounded text-sm font-medium">{exp.dates}</span>
                      </div>
                    </div>
                    <ul className="space-y-2 ml-4">
                      {exp?.description?.map((point: string, i: number) => (
                        <li key={i} className="text-sm text-gray-700 leading-relaxed flex items-start">
                          <span className="text-slate-600 mr-3 mt-1.5 font-bold">▸</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {processedData.education && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                EDUCATION
              </h2>
              <div className="space-y-4">
                {processedData.education?.map((edu: any, idx: number) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-lg">
                    <h3 className="font-bold text-slate-900 text-sm mb-1">{edu.degree}</h3>
                    <p className="text-slate-700 text-sm font-medium mb-1">{edu.university}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-slate-600 text-sm">{edu.dates || edu.year}</p>
                      {edu.gpa && <p className="text-slate-600 text-sm font-medium">GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications - Enhanced Layout */}
          {processedData.certifications && Array.isArray(processedData.certifications) && processedData.certifications.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {processedData.certifications.map((cert: any, idx: number) => {
                  console.log(`🎓 [Senior Modern] Rendering cert ${idx}:`, cert);

                  // Handle both string and object formats consistently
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
                    <div key={idx} className="bg-orange-50 border border-orange-200 rounded-md p-3 flex items-center">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                      <div className="flex-1">
                        <span className="text-sm font-medium text-slate-700">
                          {certName}
                        </span>
                        {certDate && (
                          <div className="text-xs text-slate-500 mt-1">{certDate}</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Projects */}
          {processedData.projects && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                KEY PROJECTS
              </h2>
              <div className="space-y-4">
                {processedData.projects.map((project: any, idx: number) => (
                  <div key={idx} className="border-l-4 border-indigo-500 pl-4 bg-indigo-50 p-4 rounded-r-lg">
                    <h3 className="font-bold text-slate-900 mb-2 text-sm">{project.name}</h3>
                    {project.description && (
                      <p className="text-sm text-gray-700 leading-relaxed mb-2">{project.description}</p>
                    )}
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {(Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',')).map((tech: string, techIdx: number) => (
                          <span key={techIdx} className="bg-indigo-200 text-indigo-800 px-2 py-1 rounded text-xs font-medium">
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Awards & Achievements - Show only in Senior Modern */}
          {!isConciseClassic && processedData.awards && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3"></div>
                AWARDS & ACHIEVEMENTS
              </h2>
              <div className="space-y-3">
                {processedData.awards.map((award: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between bg-yellow-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs font-bold">★</span>
                      </div>
                      <span className="text-sm font-medium text-slate-800">{award.name || award}</span>
                    </div>
                    {award.year && <span className="text-sm text-slate-600 font-medium">{award.year}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Publications - Show only in Senior Modern */}
          {!isConciseClassic && processedData.publications && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                PUBLICATIONS
              </h2>
              <div className="space-y-3">
                {processedData.publications.map((pub: any, idx: number) => (
                  <div key={idx} className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    <div className="flex items-start">
                      <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">{idx + 1}</span>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {typeof pub === 'string' ? pub : `${pub.title}. ${pub.journal || pub.venue}. ${pub.year}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Internships - Show only in Senior Modern */}
          {!isConciseClassic && processedData.internships && processedData.internships.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                INTERNSHIPS
              </h2>
              <div className="space-y-8">
                {processedData.internships.map((internship: any, idx: number) => (
                  <div key={idx} className="relative">
                    <div className="flex justify-between items-start mb-3 bg-teal-50 p-4 rounded-lg">
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-slate-900 mb-1">{internship.title}</h3>
                        <p className="text-sm font-semibold text-slate-700 mb-1">{internship.company}</p>
                        {internship.location && <p className="text-sm text-slate-600">{internship.location}</p>}
                      </div>
                      <div className="text-right">
                        <span className="bg-teal-800 text-white px-3 py-1 rounded text-sm font-medium">{internship.dates}</span>
                      </div>
                    </div>
                    {internship.description && (
                      <ul className="space-y-2 ml-4">
                        {(Array.isArray(internship.description) ? internship.description : [internship.description]).map((point: string, i: number) => (
                          <li key={i} className="text-sm text-gray-700 leading-relaxed flex items-start">
                            <span className="text-teal-600 mr-3 mt-1.5 font-bold">▸</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Academic Services - Show only in Senior Modern */}
          {!isConciseClassic && processedData.academic_services && processedData.academic_services.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></div>
                ACADEMIC SERVICES
              </h2>
              <div className="space-y-3">
                {processedData.academic_services.map((service: any, idx: number) => (
                  <div key={idx} className="bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-500">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 text-sm mb-1">
                          {typeof service === 'string' ? service : service.title || service.role}
                        </h3>
                        {typeof service === 'object' && service.organization && (
                          <p className="text-slate-700 text-sm mb-1">{service.organization}</p>
                        )}
                        {typeof service === 'object' && service.description && (
                          <p className="text-sm text-gray-700 leading-relaxed">{service.description}</p>
                        )}
                      </div>
                      {typeof service === 'object' && service.year && (
                        <span className="text-sm text-slate-600 font-medium ml-4">{service.year}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Honors & Awards (alternative naming) - Show only in Senior Modern */}
          {!isConciseClassic && processedData.honors && processedData.honors.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                HONORS & AWARDS
              </h2>
              <div className="space-y-3">
                {processedData.honors.map((honor: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between bg-amber-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs font-bold">★</span>
                      </div>
                      <span className="text-sm font-medium text-slate-800">{honor.name || honor}</span>
                    </div>
                    {honor.year && <span className="text-sm text-slate-600 font-medium">{honor.year}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Concise Classic Template - Single Page Layout
  if (isConciseClassic) {
    return (
      <div className="w-full bg-white" style={{ minHeight: 'auto', height: 'auto', overflow: 'visible' }}>
        {/* Gemini Badge for Concise Classic */}
        {shouldShowBadge && (
          <div className="absolute top-4 right-4 z-10">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
              ✨ AI Optimized
            </div>
          </div>
        )}
        {/* Header */}
        <div className="text-center py-4 px-6 border-b border-gray-200 mb-6">
          <h1 className="text-xl font-bold text-gray-900 mb-2">{data.name}</h1>
          <div className="flex justify-center items-center space-x-4 text-sm text-gray-600 flex-wrap">
            {data.contact?.email && <span>{data.contact.email}</span>}
            {data.contact?.phone && <><span>•</span><span>{data.contact.phone}</span></>}
            {data.contact?.location && <><span>•</span><span>{data.contact.location}</span></>}
            {data.contact?.linkedin && <><span>•</span><span>LinkedIn: {data.contact.linkedin}</span></>}
          </div>
        </div>

        <div className="px-6 pb-6 space-y-6">
          {/* Summary */}
          {processedData.summary && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">{processedData.summary}</p>
            </div>
          )}

          {/* Skills */}
          {processedData.skills && Array.isArray(processedData.skills) && processedData.skills.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                CORE SKILLS
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {processedData.skills.map((skill: string, idx: number) => (
                  <div key={idx} className="text-sm text-gray-700">
                    • {skill}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {processedData.experience && Array.isArray(processedData.experience) && processedData.experience.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-4">
                {processedData.experience.map((exp: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">{exp.title || exp.position}</h3>
                        <p className="text-sm font-medium text-gray-800">{exp.company}</p>
                      </div>
                      <div className="text-right text-xs text-gray-600">
                        <div>{exp.duration || exp.dates}</div>
                        {exp.location && <div>{exp.location}</div>}
                      </div>
                    </div>
                    {exp.description && Array.isArray(exp.description) && (
                      <ul className="ml-4 space-y-1">
                        {exp.description.map((desc: string, descIdx: number) => (
                          <li key={descIdx} className="text-sm text-gray-700">
                            • {desc}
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
          {processedData.education && Array.isArray(processedData.education) && processedData.education.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                EDUCATION
              </h2>
              <div className="space-y-2">
                {processedData.education.map((edu: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{edu.institution || edu.university}</div>
                        <div className="text-sm text-gray-700">{edu.degree}</div>
                      </div>
                      <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {processedData.projects && Array.isArray(processedData.projects) && processedData.projects.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                KEY PROJECTS
              </h2>
              <div className="space-y-3">
                {processedData.projects.map((project: any, idx: number) => (
                  <div key={idx}>
                    <div className="text-sm font-semibold text-gray-900 mb-1">{project.name}</div>
                    {project.description && (
                      <div className="text-sm text-gray-700 mb-1">
                        {Array.isArray(project.description) ? project.description.join(' ') : project.description}
                      </div>
                    )}
                    {project.technologies && (
                      <div className="text-xs text-gray-600">
                        Technologies: {Array.isArray(project.technologies) 
                          ? project.technologies.join(', ')
                          : project.technologies}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {(() => {
            console.log('🎓 [Concise Classic] Certifications check:', {
              exists: !!processedData.certifications,
              isArray: Array.isArray(processedData.certifications),
              length: processedData.certifications?.length,
              data: processedData.certifications,
              processedDataKeys: Object.keys(processedData),
              templateType: 'Concise Classic'
            });
            const shouldRender = processedData.certifications && Array.isArray(processedData.certifications) && processedData.certifications.length > 0;
            console.log('🎓 [Concise Classic] Should render certifications:', shouldRender);
            return shouldRender;
          })() && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {processedData.certifications.map((cert: any, idx: number) => {
                  // Handle both string and object formats
                  let certText = '';
                  if (typeof cert === 'string') {
                    certText = cert;
                  } else if (cert && typeof cert === 'object') {
                    certText = cert.name || cert.title || String(cert);
                    // If there's a date, append it
                    if (cert.date) {
                      certText += ` (${cert.date})`;
                    }
                  } else {
                    certText = String(cert);
                  }

                  return (
                    <div key={idx} className="text-sm text-gray-700">
                      • {certText}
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

  // Original/Classic Template (fallback) - should rarely be used now
  return (
    <div className="w-full h-full bg-white overflow-hidden" style={{ minHeight: '100%' }}>
      {shouldShowBadge && (
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
            ✨ AI Optimized
          </div>
        </div>
      )}
      {/* Header */}
      <div className="text-center py-6 px-5 border-b border-gray-300">
        <h1 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">{processedData.name}</h1>
        <div className="text-xs text-gray-600">
          <span>{processedData.contact?.phone} • {processedData.contact?.email} • {processedData.contact?.location}</span>
        </div>
      </div>

      {/* Summary */}
      {processedData.summary && (
        <div className="px-5 py-3 border-b border-gray-200">
          <h2 className="text-xs font-bold text-gray-900 mb-1 uppercase tracking-wider">PROFESSIONAL SUMMARY</h2>
          <p className="text-xs text-gray-700 leading-tight">{processedData.summary}</p>
        </div>
      )}

      <div className="px-5 py-3 space-y-4 flex-1">
        {/* Experience */}
        {processedData?.experience && (
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider border-b border-gray-300 pb-1">PROFESSIONAL EXPERIENCE</h2>
            {processedData?.experience?.map((exp: any, idx: number) => (
              <div key={idx} className="mb-2">
                <div className="flex justify-between items-start mb-0.5">
                  <div className="flex-1">
                    <h3 className="text-xs font-bold text-gray-900">{exp.company}</h3>
                    <p className="text-xs text-gray-700 italic">{exp.title}</p>
                    <p className="text-xs text-gray-600">{exp.location}</p>
                  </div>
                  <span className="text-xs text-gray-600 ml-2">{exp.dates}</span>
                </div>
                <ul className="space-y-0 mt-0.5">
                  {exp?.description?.map((point: string, i: number) => (
                    <li key={i} className="text-gray-700 leading-tight flex items-start text-xs">
                      <span className="text-gray-600 mr-2 mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {processedData.education && (
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider border-b border-gray-300 pb-1">EDUCATION</h2>
            {processedData?.education?.map((edu: any, idx: number) => (
              <div key={idx} className="mb-2">
                <h3 className="font-bold text-gray-900 text-xs">{edu.university}</h3>
                <p className="text-gray-700 text-xs">{edu.degree}</p>
                <p className="text-gray-600 text-xs">{edu.dates || edu.year}</p>
                {edu.gpa && <p className="text-gray-600 text-xs">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {processedData.projects && (
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider border-b border-gray-300 pb-1">PROJECTS</h2>
            {processedData.projects.map((project: any, idx: number) => (
              <div key={idx} className="mb-2">
                <h3 className="font-bold text-gray-900 mb-0.5 text-xs">{project.name}</h3>
                {project.description && (
                  <p className="text-gray-700 leading-tight mb-0.5 text-xs">{project.description}</p>
                )}
                {project.technologies && (
                  <p className="text-xs text-gray-600 italic">
                    {Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {processedData.skills && (
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider border-b border-gray-300 pb-1">TECHNICAL SKILLS</h2>
            <div className="text-xs text-gray-700 leading-tight">
              {Array.isArray(processedData.skills) ? processedData.skills.join(' • ') : processedData.skills}
            </div>
          </div>
        )}

        {/* Awards */}
        {processedData.awards && (
          <div>
            <h2 className="text-xs font-bold text-gray-900 mb-1 uppercase tracking-wider border-b border-gray-300 pb-1">AWARDS & ACHIEVEMENTS</h2>
            <div className="space-y-0.5">
              {processedData.awards.map((award: any, idx: number) => (
                <div key={idx} className="flex justify-between">
                  <span className="text-xs text-gray-900">{award.name || award}</span>
                  {award.year && <span className="text-xs text-gray-600">{award.year}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {processedData.certifications && Array.isArray(processedData.certifications) && processedData.certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-gray-900 mb-1 uppercase tracking-wider border-b border-gray-300 pb-1">CERTIFICATIONS</h2>
            <div className="space-y-0.5">
              {processedData.certifications.map((cert: any, idx: number) => {
                console.log(`🎓 [Original Template] Rendering cert ${idx}:`, cert);

                // Handle both string and object formats
                let certText = '';
                if (typeof cert === 'string') {
                  certText = cert;
                } else if (cert && typeof cert === 'object') {
                  certText = cert.name || cert.title || String(cert);
                  if (cert.date) {
                    certText += ` (${cert.date})`;
                  }
                } else {
                  certText = String(cert);
                }

                return (
                  <div key={idx} className="text-xs text-gray-700 leading-tight">
                    • {certText}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Publications */}
        {processedData.publications && (
          <div>
            <h2 className="text-xs font-bold text-gray-900 mb-1 uppercase tracking-wider border-b border-gray-300 pb-1">PUBLICATIONS</h2>
            <div className="space-y-0.5">
              {processedData.publications.map((pub: any, idx: number) => (
                <div key={idx} className="text-xs text-gray-700 leading-tight">
                  <span className="text-xs text-gray-500 mr-2">[{idx + 1}]</span>
                  {typeof pub === 'string' ? pub : `${pub.title}. ${pub.journal || pub.venue}. ${pub.year}`}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeTemplate2;