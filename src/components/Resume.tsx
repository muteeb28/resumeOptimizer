// Helper function to parse and split resume content into proper pages
const parseResumeIntoPages = (data: any): any[] => {
  console.log('📋 parseResumeIntoPages called with:', {
    hasName: !!data.name,
    hasCertifications: !!data.certifications,
    certificationsCount: data.certifications?.length,
    certificationsData: data.certifications
  });
  
  const pages = [];
  
  // If the resume has explicit multi-page structure, use it
  if (data.multiPageConfig && data.multiPageConfig.pages) {
    return data.multiPageConfig.pages;
  }
  
  // Otherwise, split logically based on content sections
  const maxItemsPerPage = {
    experience: 3,
    education: 4,
    certifications: 8,
    projects: 3,
    skills: 20
  };

  // Page 1: Header + Summary + Core Skills
  pages.push({
    pageNumber: 1,
    sections: {
      header: {
        name: data.name,
        contact: data.contact
      },
      summary: data.summary,
      skills: data.skills ? data.skills.slice(0, maxItemsPerPage.skills) : [],
      domains: data.domains || []
    }
  });

  // Page 2: Experience
  if (data.experience && data.experience.length > 0) {
    pages.push({
      pageNumber: 2,
      sections: {
        header: { name: data.name, pageNumber: 2 },
        experience: data.experience.slice(0, maxItemsPerPage.experience)
      }
    });
  }

  // Page 3: Education + Certifications + Projects + Additional content
  const remainingContent: any = {
    header: { name: data.name, pageNumber: 3 },
    education: data.education ? data.education.slice(0, maxItemsPerPage.education) : [],
    certifications: data.certifications ? data.certifications.slice(0, maxItemsPerPage.certifications) : [],
    projects: data.projects ? data.projects.slice(0, maxItemsPerPage.projects) : [],
    additionalSkills: data.skills ? data.skills.slice(maxItemsPerPage.skills) : []
  };
  
  console.log('📄 Page 3 content processing:', {
    certificationsInput: data.certifications,
    certificationsOutput: remainingContent.certifications,
    maxAllowed: maxItemsPerPage.certifications,
    willAddPage3: !!(remainingContent.education.length > 0 || remainingContent.certifications.length > 0 || remainingContent.projects.length > 0 || remainingContent.additionalSkills.length > 0)
  });

  // Only add page 3 if there's content
  if (remainingContent.education.length > 0 || remainingContent.certifications.length > 0 || 
      remainingContent.projects.length > 0 || remainingContent.additionalSkills.length > 0) {
    pages.push({
      pageNumber: 3,
      sections: remainingContent
    });
  }

  return pages;
};

// Helper function to estimate content height
const estimateContentHeight = (data: any): number => {
  let height = 100; // Base height for header
  
  if (data.experience) height += data.experience.length * 80;
  if (data.education) height += data.education.length * 60;
  if (data.skills) height += 80;
  if (data.projects) height += data.projects.length * 70;
  if (data.certifications) height += data.certifications.length * 30;
  
  return height;
};

// Helper function to split content into pages
const splitContentIntoPages = (data: any) => {
  const maxPageHeight = 800; // Approximate A4 content height in pixels
  const estimatedHeight = estimateContentHeight(data);
  
  if (estimatedHeight <= maxPageHeight) {
    return [{ ...data, pageNumber: 1, totalPages: 1, isFirstPage: true }];
  }
  
  // For multi-page resumes, split logically
  const pages = [];
  const totalPages = Math.ceil(estimatedHeight / maxPageHeight);
  
  // Page 1: Header + Experience (first 2 items) + Left sidebar
  if (data.experience && data.experience.length > 2) {
    pages.push({
      ...data,
      experience: data.experience.slice(0, 2),
      pageNumber: 1,
      totalPages,
      isFirstPage: true,
      showLeftSidebar: true
    });
    
    // Page 2: Remaining experience
    if (data.experience.length > 2) {
      pages.push({
        ...data,
        experience: data.experience.slice(2),
        education: null,
        skills: null,
        projects: null,
        certifications: null,
        awards: null,
        research: null,
        publications: null,
        pageNumber: 2,
        totalPages,
        showHeaderSimple: true,
        showLeftSidebar: false
      });
    }
    
    // Page 3: Research, Awards, Publications if needed
    if (totalPages > 2) {
      pages.push({
        ...data,
        experience: null,
        education: null,
        skills: null,
        projects: null,
        certifications: null,
        pageNumber: 3,
        totalPages,
        showHeaderSimple: true,
        showLeftSidebar: false
      });
    }
  } else {
    // Single experience or limited content
    pages.push({
      ...data,
      pageNumber: 1,
      totalPages,
      isFirstPage: true,
      showLeftSidebar: true
    });
  }
  
  return pages;
};

// Render multi-page resume with proper A4 containers
const renderMultiPageResume = (data: any) => {
  const pages = parseResumeIntoPages(data);
  console.log('📄 Pages parsed:', pages.length);
  
  return (
    <div className="space-y-6">
      {pages.map((page, index) => (
        <div key={index}>
          {/* A4 Page Container */}
          <div className="a4-page relative bg-white mx-auto shadow-lg print:shadow-none border border-gray-200"
               style={{
                 width: '210mm', // A4 width
                 height: '297mm', // A4 height
                 minHeight: '297mm',
                 maxHeight: '297mm',
                 pageBreakAfter: index < pages.length - 1 ? 'always' : 'auto',
                 position: 'relative',
                 overflow: 'hidden'
               }}>
            
            {/* Page indicator */}
            <div className="absolute top-3 right-4 text-xs text-gray-400 z-10 print:hidden">
              Page {page.pageNumber} of {pages.length}
            </div>
            
            {/* Page content with proper overflow handling */}
            <div className="h-full p-6" style={{ overflow: 'hidden' }}>
              <A4PageContent pageData={page} />
            </div>
          </div>
          
          {/* Page break for print/PDF */}
          {index < pages.length - 1 && (
            <div className="page-break" style={{ pageBreakAfter: 'always', height: '0px' }}></div>
          )}
        </div>
      ))}
    </div>
  );
};

// Helper function to create 3 pages manually from content when pages array is missing
const createThreePagesFromContent = (content: any) => {
  const page1 = {
    pageNumber: 1,
    sections: {
      header: {
        name: content.name || 'Unknown',
        contact: content.contact || {}
      },
      summary: content.summary || 'Professional summary not available',
      skills: (content.skills || []).slice(0, 20),
      domains: content.domains || []
    }
  };

  const page2 = {
    pageNumber: 2,
    sections: {
      header: { name: content.name || 'Unknown', pageNumber: 2 },
      experience: content.experience || []
    }
  };

  const page3 = {
    pageNumber: 3,
    sections: {
      header: { name: content.name || 'Unknown', pageNumber: 3 },
      education: content.education || [],
      certifications: content.certifications || [],
      projects: content.projects || [],
      additionalSkills: (content.skills || []).slice(20)
    }
  };

  return [page1, page2, page3];
};

// Page 1 Content: Header, Summary, Skills, Domains
// A4 Page Content Component that preserves original formatting
const A4PageContent = ({ pageData }: { pageData: any }) => {
  const { sections } = pageData;
  
  return (
    <div className="h-full" style={{ fontSize: '11px', lineHeight: '1.4', fontFamily: 'serif' }}>
      {/* Header section */}
      {sections.header && (
        <div className="text-center mb-4 pb-3 border-b border-gray-300">
          <h1 className="text-lg font-bold text-gray-900 mb-2" style={{ fontSize: '18px' }}>
            {sections.header.name}
          </h1>
          {sections.header.contact && (
            <div className="text-sm text-gray-600">
              <div className="flex justify-center items-center space-x-3 flex-wrap">
                {sections.header.contact.email && (
                  <span>{sections.header.contact.email}</span>
                )}
                {sections.header.contact.phone && (
                  <>
                    <span>•</span>
                    <span>{sections.header.contact.phone}</span>
                  </>
                )}
                {sections.header.contact.location && (
                  <>
                    <span>•</span>
                    <span>{sections.header.contact.location}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Summary section */}
      {sections.summary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <div className="text-sm text-gray-900 leading-relaxed" style={{ whiteSpace: 'pre-wrap' }}>
            {sections.summary}
          </div>
        </div>
      )}

      {/* Skills section */}
      {sections.skills && Array.isArray(sections.skills) && sections.skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            CORE SKILLS
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {sections.skills.map((skill: string, idx: number) => (
              <div key={idx} className="text-sm text-gray-900">
                • {skill}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Domains section */}
      {sections.domains && sections.domains.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            DOMAIN EXPERTISE
          </h2>
          <div className="space-y-1">
            {sections.domains.map((domain: string, idx: number) => (
              <div key={idx} className="text-sm text-gray-900">
                • {domain}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience section */}
      {sections.experience && Array.isArray(sections.experience) && sections.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-3">
            {sections.experience.map((exp: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      {exp.title || exp.position}
                    </h3>
                    <p className="text-sm font-medium text-gray-800">{exp.company}</p>
                  </div>
                  <div className="text-right text-xs text-gray-600">
                    <div>{exp.duration || exp.dates}</div>
                    {exp.location && <div>{exp.location}</div>}
                  </div>
                </div>
                {exp.description && Array.isArray(exp.description) && exp.description.length > 0 && (
                  <ul className="ml-4 space-y-1">
                    {exp.description.map((desc: string, descIdx: number) => (
                      <li key={descIdx} className="text-sm text-gray-900" style={{ whiteSpace: 'pre-wrap' }}>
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

      {/* Education section */}
      {sections.education && Array.isArray(sections.education) && sections.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            EDUCATION
          </h2>
          <div className="space-y-2">
            {sections.education.map((edu: any, idx: number) => (
              <div key={idx}>
                <div className="text-sm font-semibold text-gray-900">
                  {edu.institution || edu.university}
                </div>
                <div className="text-sm text-gray-800">{edu.degree}</div>
                <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications section */}
      {(() => {
        console.log('🔍 Certifications Debug:', {
          hasCertifications: !!sections.certifications,
          isArray: Array.isArray(sections.certifications),
          length: sections.certifications?.length,
          data: sections.certifications,
          sectionKeys: Object.keys(sections),
          pageData: sections
        });
        return null;
      })()}
      {sections.certifications && Array.isArray(sections.certifications) && sections.certifications.length > 0 ? (
        <div className="mb-4" style={{ backgroundColor: '#fff3cd', padding: '8px', border: '1px solid #ffeaa7' }}>
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            CERTIFICATIONS ({sections.certifications.length})
          </h2>
          <div className="space-y-1">
            {sections.certifications.map((cert: string | any, idx: number) => {
              const certText = typeof cert === 'string' ? cert : cert.name || cert.title || JSON.stringify(cert);
              return (
                <div key={idx} className="text-sm text-gray-900">
                  • {certText}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mb-4" style={{ backgroundColor: '#f8d7da', padding: '8px', border: '1px solid #f5c6cb' }}>
          <h2 className="text-sm font-bold text-red-800 mb-2">
            CERTIFICATIONS - DEBUG INFO
          </h2>
          <div className="text-xs text-red-700">
            Has certifications: {String(!!sections.certifications)}<br/>
            Is array: {String(Array.isArray(sections.certifications))}<br/>
            Length: {sections.certifications?.length || 'undefined'}<br/>
            Data: {JSON.stringify(sections.certifications)}
          </div>
        </div>
      )}

      {/* Projects section */}
      {sections.projects && Array.isArray(sections.projects) && sections.projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            KEY PROJECTS
          </h2>
          <div className="space-y-2">
            {sections.projects.map((project: any, idx: number) => (
              <div key={idx}>
                <div className="text-sm font-semibold text-gray-900">{project.name}</div>
                <div className="text-sm text-gray-900" style={{ whiteSpace: 'pre-wrap' }}>
                  {project.description}
                </div>
                {project.technologies && (
                  <div className="text-xs text-gray-600 mt-1">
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

      {/* Additional Skills section */}
      {sections.additionalSkills && sections.additionalSkills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1">
            ADDITIONAL SKILLS
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {sections.additionalSkills.map((skill: string, idx: number) => (
              <div key={idx} className="text-sm text-gray-900">
                • {skill}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Page 2 Content: Header, Experience
const PageTwoContent = ({ data }: { data: any }) => (
  <div className="h-full flex flex-col" style={{ fontSize: '10px', lineHeight: '1.3' }}>
    {/* Header */}
    <div className="text-center py-2 mb-3 border-b border-gray-300 flex-shrink-0">
      <h2 className="text-base font-semibold text-gray-900" style={{ fontSize: '14px' }}>
        {data.name || 'Professional Resume'} - Page 2
      </h2>
    </div>

    {/* Experience - scrollable content */}
    <div className="flex-1 overflow-hidden">
      <h2 className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide border-b border-gray-200 pb-1">
        Professional Experience
      </h2>
      <div className="space-y-3">
        {(data.experience || []).slice(0, 5).map((exp: any, idx: number) => (
          <div key={idx} className="mb-3">
            <div className="flex justify-between items-start mb-1.5">
              <div className="flex-1">
                <h3 className="text-xs font-semibold text-gray-900" style={{ fontSize: '11px' }}>
                  {exp.title || exp.position}
                </h3>
                <p className="text-xs text-gray-700" style={{ fontSize: '10px' }}>
                  {exp.company}
                </p>
              </div>
              <div className="text-right text-xs text-gray-600 flex-shrink-0 ml-3" style={{ fontSize: '9px' }}>
                <div>{exp.duration || exp.dates}</div>
                {exp.location && <div>{exp.location}</div>}
              </div>
            </div>
            {exp.description && exp.description.length > 0 && (
              <ul className="text-xs text-gray-800 space-y-0.5 ml-2" style={{ fontSize: '9px', lineHeight: '1.3' }}>
                {exp.description.slice(0, 4).map((desc: string, descIdx: number) => (
                  <li key={descIdx} className="flex items-start">
                    <span className="text-gray-400 mr-2 mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1">
                      {desc.length > 120 ? desc.substring(0, 120) + '...' : desc}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Page 3 Content: Header, Education, Certifications, Projects
const PageThreeContent = ({ data }: { data: any }) => (
  <div className="h-full flex flex-col" style={{ fontSize: '10px', lineHeight: '1.3' }}>
    {/* Header */}
    <div className="text-center py-2 mb-3 border-b border-gray-300 flex-shrink-0">
      <h2 className="text-base font-semibold text-gray-900" style={{ fontSize: '14px' }}>
        {data.name || 'Professional Resume'} - Page 3
      </h2>
    </div>

    {/* Content area - scrollable if needed */}
    <div className="flex-1 overflow-hidden">
      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">
            Education
          </h2>
          {data.education.slice(0, 3).map((edu: any, idx: number) => (
            <div key={idx} className="mb-2" style={{ fontSize: '9px' }}>
              <div className="text-xs font-semibold text-gray-900" style={{ fontSize: '10px' }}>
                {edu.institution || edu.university}
              </div>
              <div className="text-xs text-gray-700">{edu.degree}</div>
              <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {console.log('🗺 Page 3 Certifications Debug:', {
        hasCertifications: !!data.certifications,
        isArray: Array.isArray(data.certifications),
        length: data.certifications?.length,
        data: data.certifications
      })}
      {data.certifications && data.certifications.length > 0 ? (
        <div className="mb-4" style={{ backgroundColor: '#e8f5e8', padding: '4px', border: '1px solid #c3e6cb' }}>
          <h2 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">
            Certifications ({data.certifications.length})
          </h2>
          <div className="space-y-0.5" style={{ fontSize: '9px' }}>
            {data.certifications.slice(0, 8).map((cert: string, idx: number) => (
              <div key={idx} className="flex items-center text-gray-800">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 flex-shrink-0"></span>
                <span className="truncate">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-4" style={{ backgroundColor: '#f8d7da', padding: '4px', border: '1px solid #f5c6cb' }}>
          <h2 className="text-xs font-semibold text-red-700 mb-1">
            CERTIFICATIONS DEBUG
          </h2>
          <div className="text-xs text-red-600">
            Has: {String(!!data.certifications)} | Array: {String(Array.isArray(data.certifications))} | Length: {data.certifications?.length || 'undefined'}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">
            Key Projects
          </h2>
          {data.projects.slice(0, 3).map((project: any, idx: number) => (
            <div key={idx} className="mb-2" style={{ fontSize: '9px' }}>
              <div className="text-xs font-semibold text-gray-900" style={{ fontSize: '10px' }}>
                {project.name}
              </div>
              <div className="text-xs text-gray-700 leading-tight">
                {project.description && project.description.length > 100 
                  ? project.description.substring(0, 100) + '...'
                  : project.description}
              </div>
              {project.technologies && (
                <div className="text-xs text-gray-600 mt-0.5">
                  Technologies: {Array.isArray(project.technologies) 
                    ? project.technologies.slice(0, 5).join(', ')
                    : project.technologies}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Additional Skills */}
      {data.skills && data.skills.length > 16 && (
        <div className="mb-4">
          <h2 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">
            Additional Skills
          </h2>
          <div className="grid grid-cols-2 gap-1" style={{ fontSize: '9px' }}>
            {data.skills.slice(16, 28).map((skill: string, idx: number) => (
              <div key={idx} className="flex items-center text-gray-700 py-0.5">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 flex-shrink-0"></span>
                <span className="truncate">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

// Component for individual sections of multi-page template
const MultiPageSection = ({ page, totalPages }: { page: any; totalPages: number }) => {
  const { pageNumber, sections } = page;
  
  return (
    <div 
      className="relative bg-white mx-auto mb-6 shadow-lg print:shadow-none print:mb-0"
      style={{
        width: '210mm', // A4 width
        height: '297mm', // A4 height
        minHeight: '297mm',
        maxHeight: '297mm',
        aspectRatio: '210/297', // A4 aspect ratio
        overflow: 'hidden',
        pageBreakAfter: pageNumber < totalPages ? 'always' : 'auto'
      }}
    >
      {/* Page indicator */}
      <div className="absolute top-3 right-4 text-xs text-gray-400 z-10 print:hidden">
        Page {pageNumber} of {totalPages}
      </div>

      <div className="h-full p-6 overflow-hidden">
        {/* Header */}
        {sections.header && (
          <div className="text-center py-3 mb-4 border-b border-gray-200">
            <h1 className="text-xl font-medium text-gray-900 mb-2">
              {sections.header.name}
            </h1>
            {pageNumber === 1 && sections.header.contact && (
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex justify-center items-center space-x-4 flex-wrap">
                  {sections.header.contact.email && (
                    <a href={`mailto:${sections.header.contact.email}`} 
                       className="text-gray-600 hover:text-gray-800">
                      {sections.header.contact.email}
                    </a>
                  )}
                  {sections.header.contact.phone && (
                    <>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">{sections.header.contact.phone}</span>
                    </>
                  )}
                  {sections.header.contact.location && (
                    <>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">{sections.header.contact.location}</span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Page content based on page number */}
        <div className="space-y-4">
          {/* Page 1: Summary, Skills, Domains */}
          {pageNumber === 1 && (
            <>
              {sections.summary && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Professional Summary
                  </h2>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {sections.summary}
                  </p>
                </div>
              )}
              
              {sections.skills && sections.skills.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Core Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {sections.skills.map((skill: string, idx: number) => (
                      <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {sections.domains && sections.domains.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Domain Expertise
                  </h2>
                  <div className="space-y-1">
                    {sections.domains.map((domain: string, idx: number) => (
                      <div key={idx} className="text-sm text-gray-800">• {domain}</div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Page 2: Experience */}
          {pageNumber === 2 && sections.experience && (
            <div>
              <h2 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wider border-b border-gray-200 pb-1">
                Professional Experience
              </h2>
              <div className="space-y-4">
                {sections.experience.map((exp: any, idx: number) => (
                  <div key={idx} className="mb-4">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{exp.title}</h3>
                        <p className="text-sm text-gray-700">{exp.company}</p>
                      </div>
                      <div className="text-right text-xs text-gray-600">
                        <div>{exp.duration}</div>
                        {exp.location && <div>{exp.location}</div>}
                      </div>
                    </div>
                    {exp.description && exp.description.length > 0 && (
                      <ul className="text-xs text-gray-800 space-y-0.5 ml-2">
                        {exp.description.map((desc: string, descIdx: number) => (
                          <li key={descIdx} className="flex items-start">
                            <span className="text-gray-400 mr-2 mt-1">•</span>
                            <span className="flex-1">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Page 3: Education, Certifications, Projects */}
          {pageNumber === 3 && (
            <>
              {sections.education && sections.education.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Education
                  </h2>
                  {sections.education.map((edu: any, idx: number) => (
                    <div key={idx} className="mb-2">
                      <div className="text-sm font-medium text-gray-900">{edu.institution || edu.university}</div>
                      <div className="text-sm text-gray-700">{edu.degree}</div>
                      <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                    </div>
                  ))}
                </div>
              )}

              {sections.certifications && sections.certifications.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Certifications
                  </h2>
                  <div className="space-y-1">
                    {sections.certifications.map((cert: string, idx: number) => (
                      <div key={idx} className="text-sm text-gray-800">• {cert}</div>
                    ))}
                  </div>
                </div>
              )}

              {sections.projects && sections.projects.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Key Projects
                  </h2>
                  {sections.projects.map((project: any, idx: number) => (
                    <div key={idx} className="mb-2">
                      <div className="text-sm font-medium text-gray-900">{project.name}</div>
                      <div className="text-sm text-gray-700">{project.description}</div>
                      {project.technologies && (
                        <div className="text-xs text-gray-600 mt-1">
                          Technologies: {project.technologies.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {sections.additionalSkills && sections.additionalSkills.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider border-b border-gray-200 pb-1">
                    Additional Skills
                  </h2>
                  <div className="flex flex-wrap gap-1">
                    {sections.additionalSkills.map((skill: string, idx: number) => (
                      <span key={idx} className="text-xs bg-gray-50 px-2 py-0.5 rounded text-gray-600">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const Resume = ({ data, previewMode = false }: { data: any; previewMode?: boolean }) => {
  if (!data) return null;

  // Structured debug info only
  console.log('📄 Resume Debug:', {
    formatType: data.formatType,
    pageCount: data.pageCount,
    hasMultiPageConfig: !!data.multiPageConfig,
    previewMode,
    contentSections: Object.keys(data).length
  });

  // Check if this is a multi-page template from the new system
  const isMultiPageTemplate = data.formatType === 'multi_page' || data.pageCount === 3 || data.multiPageConfig;
  
  // Add safety fallback for missing data structure
  if (isMultiPageTemplate && (!data.name || !data.contact)) {
    console.warn('⚠️ Multi-page template missing required data structure, falling back to traditional template');
    const fallbackData = { ...data, formatType: undefined, pageCount: undefined };
    return <Resume data={fallbackData} previewMode={previewMode} />;
  }
  
  if (isMultiPageTemplate) {
    console.log('📋 Multi-page template:', {
      pages: data.pageCount || 3,
      previewMode,
      hasExperience: !!data.experience,
      hasEducation: !!data.education
    });
    
    // In preview mode, show only page 1
    if (previewMode) {
      return (
        <div className="w-full bg-gray-100 overflow-auto font-serif py-4" 
             style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}>
          <div className="space-y-6">
            {/* Show only Page 1 */}
            <div className="relative bg-white mx-auto shadow-lg print:shadow-none border border-gray-200"
                 style={{
                   width: '210mm',
                   height: '297mm',
                   minHeight: '297mm',
                   maxHeight: '297mm',
                   position: 'relative',
                   display: 'flex',
                   flexDirection: 'column'
                 }}>
              <div className="absolute top-3 right-4 text-xs text-gray-400 z-10">
                Page 1 of 3 (Preview)
              </div>
              <div className="flex-1 p-6" style={{ overflow: 'hidden', height: '100%' }}>
                <A4PageContent pageData={{
                  pageNumber: 1,
                  sections: {
                    header: {
                      name: data.name,
                      contact: data.contact
                    },
                    summary: data.summary,
                    skills: data.skills ? data.skills.slice(0, 20) : [],
                    domains: data.domains || []
                  }
                }} />
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    // Handle the new multi-page format with exactly 3 A4 pages (full view)
    return (
      <div className="w-full bg-gray-100 overflow-auto font-serif min-h-screen py-4" 
           style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}>
        {renderMultiPageResume(data)}
      </div>
    );
  }

  // Use existing logic for traditional templates
  const pages = splitContentIntoPages(data);

  return (
    <div className="w-full bg-gray-100 overflow-auto font-serif min-h-screen py-4" 
         style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}>
      {pages.map((pageData, pageIndex) => (
        <ResumePage key={pageIndex} data={pageData} />
      ))}
    </div>
  );
};

// Individual page component with A4 dimensions
const ResumePage = ({ data }: { data: any }) => {
  const { pageNumber, totalPages, isFirstPage, showHeaderSimple, showLeftSidebar } = data;
  
  return (
    <div 
      className="relative bg-white mx-auto mb-6 shadow-lg print:shadow-none print:mb-0"
      style={{
        width: '210mm', // A4 width
        height: '297mm', // A4 height
        minHeight: '297mm',
        maxHeight: '297mm',
        aspectRatio: '210/297', // A4 aspect ratio
        overflow: 'hidden',
        pageBreakAfter: pageNumber < totalPages ? 'always' : 'auto'
      }}
    >
      {/* Page indicator */}
      {totalPages > 1 && (
        <div className="absolute top-3 right-4 text-xs text-gray-400 z-10 print:hidden">
          Page {pageNumber} of {totalPages}
        </div>
      )}

      <div className="h-full p-4 overflow-hidden">
        {/* Header - Full on first page, simplified on subsequent pages */}
        {isFirstPage ? (
          <div className="text-center py-2 mb-3 border-b border-gray-100 pb-3">
            <h1 className="text-lg font-medium text-gray-900 mb-1">
              {data.name}
            </h1>
            <div className="text-xs text-gray-600 space-y-0.5">
              <div className="flex justify-center items-center space-x-2 flex-wrap">
                <a href={`mailto:${data.contact.email}`} className="text-gray-600 hover:text-gray-800">
                  {data.contact.email}
                </a>
                <span className="text-gray-400">•</span>
                <a href={`tel:${data.contact.phone}`} className="text-gray-600 hover:text-gray-800">
                  {data.contact.phone}
                </a>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{data.contact.location}</span>
              </div>
            </div>
          </div>
        ) : showHeaderSimple && (
          <div className="text-center py-1 mb-2 border-b border-gray-100">
            <h2 className="text-sm font-medium text-gray-900">{data.name} - Page {pageNumber}</h2>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="flex px-2 pb-2 flex-1 h-full">
          {/* Left Column - Sidebar (only on first page or when specified) */}
          {showLeftSidebar && (
            <div className="w-2/5 pr-4 space-y-2 text-xs leading-tight">
              
              {/* Education */}
              {data.education && (
                <div className="border-b border-gray-100 pb-2 mb-2">
                  <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Education</h2>
                  {data.education.map((edu: any, idx: number) => (
                    <div key={idx} className="mb-1">
                      <div className="font-medium text-xs text-gray-900">{edu.university || edu.institution}</div>
                      <div className="text-xs text-gray-700">{edu.degree}</div>
                      <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                      {edu.gpa && <div className="text-xs text-gray-600">GPA: {edu.gpa}</div>}
                    </div>
                  ))}
                </div>
              )}

              {/* Links */}
              <div className="border-b border-gray-100 pb-2 mb-2">
                <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Links</h2>
                <div className="space-y-1 pl-1">
                  {data.contact.email && (
                    <div className="flex items-start">
                      <span className="text-xs text-gray-600 font-medium w-16 mt-0.5">Email:</span>
                      <a href={`mailto:${data.contact.email}`} className="text-xs text-red-600 hover:text-red-800 hover:underline transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 rounded px-1 ml-1 break-all">
                        {data.contact.email}
                      </a>
                    </div>
                  )}
                  {data.contact.linkedin && (
                    <div className="flex items-start">
                      <span className="text-xs text-gray-600 font-medium w-16 mt-0.5">LinkedIn:</span>
                      <a href={`https://${data.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded px-1 ml-1 break-all">
                        {data.contact.linkedin}
                      </a>
                    </div>
                  )}
                  {data.contact.github && (
                    <div className="flex items-start">
                      <span className="text-xs text-gray-600 font-medium w-16 mt-0.5">GitHub:</span>
                      <a href={`https://${data.contact.github}`} target="_blank" rel="noopener noreferrer" className="text-xs text-purple-600 hover:text-purple-800 hover:underline transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 rounded px-1 ml-1 break-all">
                        {data.contact.github}
                      </a>
                    </div>
                  )}
                  <div className="flex items-start">
                    <span className="text-xs text-gray-600 font-medium w-16 mt-0.5">Portfolio:</span>
                    <a href={`https://${data.contact.website || data.contact.portfolio || 'hotstar-gpt-bi66.vercel.app'}`} target="_blank" rel="noopener noreferrer" className="text-xs text-green-600 hover:text-green-800 hover:underline transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 rounded px-1 ml-1 break-all">
                      {data.contact.website || data.contact.portfolio || 'hotstar-gpt-bi66.vercel.app'}
                    </a>
                  </div>
                </div>
              </div>

              {/* Coursework */}
              {data.coursework && (
                <div className="border-b border-gray-100 pb-2 mb-2">
                  <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Coursework</h2>
                  <div className="text-xs text-gray-700 leading-tight">
                    {Array.isArray(data.coursework) ? data.coursework.slice(0, 10).join(', ') : data.coursework}
                  </div>
                </div>
              )}

              {/* Skills */}
              {data.skills && (
                <div className="border-b border-gray-100 pb-2 mb-2">
                  <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Skills</h2>
                  <div>
                    <div className="font-bold text-xs text-gray-900 mb-1">PROGRAMMING</div>
                    <div className="text-xs text-gray-700 leading-tight">
                      {Array.isArray(data.skills) ? data.skills.slice(0, 10).join(' • ') : data.skills}
                    </div>
                  </div>
                </div>
              )}

              {/* Certifications */}
              <div className="border-b border-gray-100 pb-2 mb-2">
                <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Certifications</h2>
                <div className="space-y-0.5">
                  {(data.certifications && data.certifications.length > 0) ? (
                    data.certifications.map((cert: any, idx: number) => (
                      <div key={idx} className="mb-1">
                        <div className="font-bold text-xs text-gray-900">{cert.name || cert}</div>
                        <div className="text-xs text-gray-600">{cert.dates || cert.date}</div>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="mb-1">
                        <div className="font-bold text-xs text-gray-900">Namaste React</div>
                        <div className="text-xs text-gray-600">10/2024 – 02/2025</div>
                      </div>
                      <div className="mb-1">
                        <div className="font-bold text-xs text-gray-900">AWS Cloud Practitioner</div>
                        <div className="text-xs text-gray-600">08/2025 – Present</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Projects - Left Column */}
              {data.projects && (
                <div>
                  <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Projects</h2>
                  <div className="space-y-1">
                    {data.projects.slice(0, 3).map((project: any, idx: number) => (
                      <div key={idx} className="mb-2">
                        <div className="font-bold text-xs text-gray-900 mb-0.5">{project.name}</div>
                        {project.description && (
                          <div className="text-xs text-gray-700 leading-tight mb-0.5">{project.description.slice(0, 80)}...</div>
                        )}
                        {project.technologies && (
                          <div className="text-xs text-gray-600 italic">
                            {Array.isArray(project.technologies) ? project.technologies.slice(0, 4).join(', ') : project.technologies}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Right Column - Main Content */}
          <div className={`${showLeftSidebar ? 'w-3/5 pl-4' : 'w-full'} space-y-2 text-xs leading-tight ${showLeftSidebar ? 'border-l border-gray-200' : ''}`}>
            
            {/* Experience */}
            {data.experience && (
              <div className="border-b border-gray-100 pb-2 mb-2">
                <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Professional Experience</h2>
                {data.experience.map((exp: any, idx: number) => (
                  <div key={idx} className="mb-2 pb-1 border-b border-gray-100 last:border-b-0">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex-1">
                        <h3 className="font-medium text-xs text-gray-900">{exp.company}</h3>
                        <p className="text-xs text-gray-700 italic">{exp.title}</p>
                        <p className="text-xs text-gray-600">{exp.location}</p>
                      </div>
                      <span className="text-xs text-gray-600 ml-2 font-normal">{exp.dates}</span>
                    </div>
                    {exp.description && (
                      <ul className="space-y-0">
                        {exp.description.map((point: string, i: number) => (
                          <li key={i} className="text-xs text-gray-700 leading-tight flex items-start">
                            <span className="mr-2 mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Research */}
            {data.research && (
              <div className="border-b border-gray-100 pb-2 mb-2">
                <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Research</h2>
                {data.research.slice(0, 2).map((research: any, idx: number) => (
                  <div key={idx} className="mb-2">
                    <div className="flex justify-between items-start mb-0.5">
                      <span className="font-bold text-xs text-gray-900">{research.institution}</span>
                      <span className="text-xs text-gray-600">{research.dates}</span>
                    </div>
                    <div className="text-xs text-gray-700 italic mb-0.5">{research.title}</div>
                    {research.description && (
                      <div className="text-xs text-gray-700 leading-tight">{research.description.slice(0, 100)}...</div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Awards */}
            {data.awards && (
              <div className="border-b border-gray-100 pb-2 mb-2">
                <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Awards</h2>
                <div className="space-y-0.5">
                  {data.awards.slice(0, 4).map((award: any, idx: number) => (
                    <div key={idx} className="flex justify-between">
                      <span className="text-xs text-gray-900">{award.name || award}</span>
                      {award.year && <span className="text-xs text-gray-600">{award.year}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Publications */}
            {data.publications && (
              <div>
                <h2 className="text-xs font-normal text-gray-700 mb-1 uppercase tracking-wider">Publications</h2>
                <div className="space-y-0.5">
                  {data.publications.slice(0, 3).map((pub: any, idx: number) => (
                    <div key={idx} className="text-xs text-gray-700 leading-tight">
                      <span className="text-xs text-gray-500 mr-2">[{idx + 1}]</span>
                      {typeof pub === 'string' ? pub.slice(0, 100) + '...' : `${pub.title}. ${pub.journal || pub.venue}. ${pub.year}`}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;