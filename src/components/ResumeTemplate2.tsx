import React from 'react';

// Multi-page resume utilities
interface PageContent {
  pageNumber: number;
  sections: string[];
  content: {
    header?: any;
    summary?: string;
    experience?: any[];
    education?: any[];
    skills?: any[];
    projects?: any[];
    certifications?: any[];
    awards?: any[];
  };
}

// Improved content size estimation for page break decisions
function estimateContentSize(data: any): number {
  let size = 0;
  
  // Header and contact info (fixed size)
  size += 100;
  
  // Summary section
  if (data.summary) {
    size += Math.min(data.summary.length / 4, 150); // More accurate character-to-space ratio
  }
  
  // Skills section (compact)
  if (data.skills?.length) {
    size += Math.min(data.skills.length * 10, 120); // Skills are typically compact
  }
  
  // Experience section (major space consumer)
  if (data.experience?.length) {
    data.experience.forEach((exp: any) => {
      size += 80; // Job header with company, title, dates
      if (exp.description?.length) {
        // Each bullet point takes more space
        size += exp.description.length * 20;
      }
    });
  }
  
  // Education section
  if (data.education?.length) {
    size += data.education.length * 50;
  }
  
  // Projects section
  if (data.projects?.length) {
    data.projects.forEach((proj: any) => {
      size += 70; // Project header
      if (proj.description) size += proj.description.length / 3;
      if (proj.technologies) size += 30; // Technology tags
    });
  }
  
  // Certifications section
  if (data.certifications?.length) {
    size += data.certifications.length * 15;
  }
  
  // Other sections
  if (data.awards?.length) size += data.awards.length * 30;
  
  console.log(`📄 Content size estimation: ${size} units`);
  return size;
}

// Determine if resume needs multiple pages based on content analysis and original page count
function shouldUseMultiPage(data: any): boolean {
  const contentSize = estimateContentSize(data);
  const singlePageCapacity = 1000; // Conservative single-page capacity
  
  // Check explicit multi-page indicators from backend
  const hasMultiPageFlag = data.formatType === 'multi_page';
  const hasOriginalPageCount = data.pageCount && data.pageCount > 1;
  
  // If we have original page count > 1, respect it
  if (hasOriginalPageCount) {
    console.log(`📄 Respecting original page count: ${data.pageCount} pages`);
    return true;
  }
  
  // Content-based detection
  const hasLargeContent = contentSize > singlePageCapacity;
  const hasLongExperience = data.experience?.length > 4;
  const hasMultipleLargeSections = [
    data.experience?.length > 3,
    data.projects?.length > 2,
    data.certifications?.length > 5,
    data.summary?.length > 400
  ].filter(Boolean).length > 2;
  
  const isMultiPage = hasMultiPageFlag || hasLargeContent || (hasLongExperience && hasMultipleLargeSections);
  
  console.log(`📄 Multi-page analysis:`, {
    contentSize,
    singlePageCapacity,
    hasMultiPageFlag,
    hasOriginalPageCount,
    originalPageCount: data.pageCount,
    hasLargeContent,
    hasLongExperience,
    hasMultipleLargeSections,
    decision: isMultiPage ? 'MULTI-PAGE' : 'SINGLE-PAGE'
  });
  
  return isMultiPage;
}

// Intelligently split resume content across multiple pages
function splitContentIntoPages(data: any): PageContent[] {
  const pages: PageContent[] = [];
  
  // Determine target page count from original or default to 3
  const targetPages = data.pageCount && data.pageCount > 1 ? data.pageCount : 3;
  
  // Calculate capacity per page based on target page count
  const totalContentSize = estimateContentSize(data);
  const pageCapacity = Math.max(600, Math.ceil(totalContentSize / targetPages)); // At least 600 capacity per page
  
  let currentPageSize = 0;
  let pageNumber = 1;
  
  console.log(`📄 Starting content split for ${data.name || 'Unknown'}`);
  console.log(`📄 Target pages: ${targetPages}, Total content size: ${totalContentSize}, Page capacity: ${pageCapacity}`);
  
  // Initialize first page with header
  let currentPage: PageContent = {
    pageNumber: 1,
    sections: ['header'],
    content: {
      header: { 
        name: data.name,
        contact: data.contact
      }
    }
  };
  currentPageSize += 100; // Header size
  
  // Add summary to first page if it fits
  if (data.summary) {
    const summarySize = Math.min(data.summary.length / 4, 150);
    if (currentPageSize + summarySize < pageCapacity * 0.8) {
      currentPage.content.summary = data.summary;
      currentPage.sections.push('summary');
      currentPageSize += summarySize;
      console.log(`📄 Added summary to page 1 (size: ${summarySize})`);
    }
  }
  
  // Add skills to first page if they fit
  if (data.skills?.length) {
    const skillsSize = Math.min(data.skills.length * 10, 120);
    if (currentPageSize + skillsSize < pageCapacity * 0.8) {
      currentPage.content.skills = data.skills;
      currentPage.sections.push('skills');
      currentPageSize += skillsSize;
      console.log(`📄 Added skills to page 1 (size: ${skillsSize})`);
    }
  }
  
  // Process experience section (most complex)
  if (data.experience?.length) {
    let experienceForCurrentPage: any[] = [];
    
    for (const exp of data.experience) {
      const expSize = 80 + (exp.description?.length || 0) * 20;
      
      // If adding this experience would exceed capacity, start new page
      if (currentPageSize + expSize > pageCapacity && experienceForCurrentPage.length > 0) {
        // Save current experience to current page
        if (experienceForCurrentPage.length > 0) {
          currentPage.content.experience = experienceForCurrentPage;
          currentPage.sections.push('experience');
          console.log(`📄 Added ${experienceForCurrentPage.length} experience items to page ${currentPage.pageNumber}`);
        }
        pages.push(currentPage);
        
        // Start new page
        pageNumber++;
        currentPage = {
          pageNumber,
          sections: ['header'],
          content: {
            header: { 
              name: data.name,
              contact: data.contact,
              pageNumber
            }
          }
        };
        currentPageSize = 100;
        experienceForCurrentPage = [];
        console.log(`📄 Started new page ${pageNumber}`);
      }
      
      experienceForCurrentPage.push(exp);
      currentPageSize += expSize;
    }
    
    // Add remaining experience to current page
    if (experienceForCurrentPage.length > 0) {
      currentPage.content.experience = experienceForCurrentPage;
      currentPage.sections.push('experience');
      console.log(`📄 Added ${experienceForCurrentPage.length} remaining experience items to page ${currentPage.pageNumber}`);
    }
  }
  
  // Process remaining sections
  const remainingSections = [
    { key: 'education', data: data.education, sizePerItem: 50 },
    { key: 'projects', data: data.projects, sizePerItem: 80 },
    { key: 'certifications', data: data.certifications, sizePerItem: 15 }
  ];
  
  for (const { key, data: sectionData, sizePerItem } of remainingSections) {
    if (sectionData?.length) {
      const sectionSize = Math.min(sectionData.length * sizePerItem, 200);
      
      // If section won't fit on current page, start new page
      if (currentPageSize + sectionSize > pageCapacity) {
        pages.push(currentPage);
        pageNumber++;
        currentPage = {
          pageNumber,
          sections: ['header'],
          content: {
            header: { 
              name: data.name,
              contact: data.contact,
              pageNumber
            }
          }
        };
        currentPageSize = 100;
        console.log(`📄 Started new page ${pageNumber} for ${key}`);
      }
      
      (currentPage.content as any)[key] = sectionData;
      currentPage.sections.push(key);
      currentPageSize += sectionSize;
      console.log(`📄 Added ${key} to page ${currentPage.pageNumber} (size: ${sectionSize})`);
    }
  }
  
  // Add final page
  pages.push(currentPage);
  
  console.log(`📄 Content split complete: ${pages.length} pages`);
  pages.forEach((page, idx) => {
    console.log(`📄 Page ${idx + 1}: [${page.sections.join(', ')}]`);
  });
  
  return pages;
}

// Helper function to trim content for Concise Classic template - Less aggressive for multi-page content
const trimForConciseClassic = (sections: any) => {
  console.log('✂️ [trimForConciseClassic] Starting trim process for:', {
    inputKeys: sections ? Object.keys(sections) : [],
    experienceCount: Array.isArray(sections?.experience) ? sections.experience.length : 0,
    skillsCount: Array.isArray(sections?.skills) ? sections.skills.length : 0,
    summaryLength: sections?.summary?.length || 0,
    isMultiPage: sections?.formatType === 'multi_page'
  });
  
  const trimmed = { ...sections };
  
  // Check if this is multi-page content - if so, be less aggressive
  const isMultiPage = sections?.formatType === 'multi_page' || sections?.pageCount > 1;
  
  // Less aggressive summary trimming for multi-page
  if (trimmed.summary) {
    const sentences = trimmed.summary.split(/[.!?]+/);
    const maxSentences = isMultiPage ? 6 : 4; // More sentences for multi-page
    const maxChars = isMultiPage ? 500 : 300; // More characters for multi-page
    
    if (sentences.length > maxSentences) {
      trimmed.summary = sentences.slice(0, maxSentences).join('. ').trim() + '.';
    }
    if (trimmed.summary.length > maxChars) {
      trimmed.summary = trimmed.summary.substring(0, maxChars).trim() + '...';
    }
  }
  
  // More skills for multi-page content
  if (trimmed.skills && Array.isArray(trimmed.skills)) {
    const maxSkills = isMultiPage ? 20 : 16;
    trimmed.skills = trimmed.skills.slice(0, maxSkills);
  }
  
  // More experience entries and bullets for multi-page
  if (trimmed.experience && Array.isArray(trimmed.experience)) {
    const maxJobs = isMultiPage ? 8 : 5; // More jobs for multi-page
    const maxBullets = isMultiPage ? 6 : 5; // More bullets per job for multi-page
    
    trimmed.experience = trimmed.experience.slice(0, maxJobs).map((exp: any) => ({
      ...exp,
      description: Array.isArray(exp.description) ? exp.description.slice(0, maxBullets) : exp.description
    }));
  }
  
  // More projects for multi-page
  if (trimmed.projects && Array.isArray(trimmed.projects)) {
    const maxProjects = isMultiPage ? 4 : 2;
    const maxProjBullets = isMultiPage ? 3 : 2;
    
    trimmed.projects = trimmed.projects.slice(0, maxProjects).map((project: any) => ({
      ...project,
      description: Array.isArray(project.description) ? project.description.slice(0, maxProjBullets) : project.description
    }));
  }
  
  // Education - keep all but trim descriptions
  if (trimmed.education && Array.isArray(trimmed.education)) {
    trimmed.education = trimmed.education.map((edu: any) => ({
      university: edu.university || edu.institution,
      degree: edu.degree,
      year: edu.year || edu.dates,
      location: edu.location // Keep location for multi-page
    }));
  }
  
  // Certifications - keep more for multi-page
  if (trimmed.certifications && Array.isArray(trimmed.certifications)) {
    const maxCerts = isMultiPage ? 12 : 8; // More certifications for multi-page
    trimmed.certifications = trimmed.certifications.slice(0, maxCerts);
    
    console.log('✂️ [trimForConciseClassic] Certifications preserved:', {
      count: trimmed.certifications.length,
      maxAllowed: maxCerts,
      isMultiPage
    });
  } else {
    console.log('⚠️ [trimForConciseClassic] No certifications to preserve:', trimmed.certifications);
  }
  
  // For multi-page, keep some optional sections
  if (!isMultiPage) {
    delete trimmed.publications;
    delete trimmed.awards;
    delete trimmed.coursework;
    delete trimmed.volunteer;
    delete trimmed.languages;
    delete trimmed.patents;
    delete trimmed.honors;
  }
  
  console.log('✂️ [trimForConciseClassic] Finished trim process:', {
    outputKeys: Object.keys(trimmed),
    experienceCount: Array.isArray(trimmed?.experience) ? trimmed.experience.length : 0,
    skillsCount: Array.isArray(trimmed?.skills) ? trimmed.skills.length : 0,
    summaryLength: trimmed?.summary?.length || 0,
    certificationsCount: Array.isArray(trimmed?.certifications) ? trimmed.certifications.length : 0,
    projectsCount: Array.isArray(trimmed?.projects) ? trimmed.projects.length : 0,
    isMultiPage,
    trimStrategy: isMultiPage ? 'LESS_AGGRESSIVE' : 'STANDARD'
  });
  
  return trimmed;
};

// Multi-page resume component
const MultiPageResumeTemplate = ({ data, pages, templateStyle }: { data: any, pages: PageContent[], templateStyle: string }) => {
  const shouldShowBadge = data.metadata?.source === 'gemini' && data.isOptimized === true;
  const isSeniorModern = templateStyle === 'senior-modern';
  
  return (
    <div className="multi-page-resume">
      {pages.map((page, pageIndex) => (
        <div 
          key={pageIndex} 
          className={`a4-page page-break-after ${isSeniorModern ? 'bg-gradient-to-br from-slate-50 to-gray-50' : 'bg-white'}`}
        >
          {/* Gemini Badge on first page */}
          {shouldShowBadge && page.pageNumber === 1 && (
            <div className="absolute top-4 right-4 z-10">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                ✨ AI Optimized
              </div>
            </div>
          )}
          
          {/* Page Header */}
          {page.content.header && (
            <div className={isSeniorModern ? 
              "bg-gradient-to-r from-slate-800 to-slate-700 text-white px-6 py-4 mb-4" : 
              "text-center py-3 border-b border-gray-300 mb-3"
            }>
              {page.pageNumber === 1 ? (
                // First page - full header
                <>
                  <h1 className={isSeniorModern ? "text-2xl font-bold mb-3 tracking-wide" : "text-xl font-bold text-gray-900 mb-2"}>
                    {page.content.header.name}
                  </h1>
                  <div className={isSeniorModern ? 
                    "flex flex-wrap gap-6 text-sm text-slate-200" : 
                    "flex justify-center items-center space-x-4 text-sm text-gray-600 flex-wrap"
                  }>
                    {data.contact?.email && <span>{data.contact.email}</span>}
                    {!isSeniorModern && data.contact?.phone && <><span>•</span><span>{data.contact.phone}</span></>}
                    {isSeniorModern && data.contact?.phone && <span>{data.contact.phone}</span>}
                    {!isSeniorModern && data.contact?.location && <><span>•</span><span>{data.contact.location}</span></>}
                    {isSeniorModern && data.contact?.location && <span>{data.contact.location}</span>}
                  </div>
                </>
              ) : (
                // Continuation pages - minimal header
                <div className={isSeniorModern ? 
                  "flex justify-between items-center" : 
                  "flex justify-between items-center text-gray-900"
                }>
                  <h2 className={isSeniorModern ? "text-lg font-bold" : "text-lg font-bold"}>
                    {page.content.header.name}
                  </h2>
                  <span className={isSeniorModern ? "text-slate-200" : "text-gray-600"}>
                    Page {page.pageNumber}
                  </span>
                </div>
              )}
            </div>
          )}
          
          {/* Page Content */}
          <div className="a4-content space-y-4 px-6 pb-6">
            
            {/* Summary Section */}
            {page.content.summary && (
              <div className={isSeniorModern ? 
                "bg-white p-4 rounded-lg shadow-sm border-l-4 border-slate-600" : 
                ""
              }>
                <h2 className={isSeniorModern ? 
                  "text-lg font-bold text-slate-800 mb-3 flex items-center" : 
                  "text-sm font-bold text-gray-800 mb-2 border-b border-gray-300 pb-1 uppercase tracking-wider"
                }>
                  {isSeniorModern && <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>}
                  {isSeniorModern ? 'EXECUTIVE SUMMARY' : 'PROFESSIONAL SUMMARY'}
                </h2>
                <p className={isSeniorModern ? 
                  "text-sm text-gray-700 leading-relaxed" : 
                  "text-sm text-gray-700 leading-relaxed"
                }>
                  {page.content.summary}
                </p>
              </div>
            )}
            
            {/* Skills Section */}
            {page.content.skills && (
              <div className={isSeniorModern ? "bg-white p-6 rounded-lg shadow-sm" : ""}>
                <h2 className={isSeniorModern ? 
                  "text-lg font-bold text-slate-800 mb-4 flex items-center" : 
                  "text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider"
                }>
                  {isSeniorModern && <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>}
                  {isSeniorModern ? 'CORE COMPETENCIES' : 'CORE SKILLS'}
                </h2>
                <div className={isSeniorModern ? "grid grid-cols-2 md:grid-cols-3 gap-3" : "grid grid-cols-2 md:grid-cols-3 gap-2"}>
                  {(Array.isArray(page.content.skills) ? page.content.skills : page.content.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
                    isSeniorModern ? (
                      <div key={idx} className="bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-center">
                        <span className="text-sm font-medium text-slate-700">{skill}</span>
                      </div>
                    ) : (
                      <span key={idx} className="text-sm text-gray-700">• {skill}</span>
                    )
                  ))}
                </div>
              </div>
            )}
            
            {/* Experience Section */}
            {page.content.experience && (
              <div className={isSeniorModern ? "bg-white p-6 rounded-lg shadow-sm" : ""}>
                <h2 className={isSeniorModern ? 
                  "text-lg font-bold text-slate-800 mb-6 flex items-center" : 
                  "text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider"
                }>
                  {isSeniorModern && <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>}
                  PROFESSIONAL EXPERIENCE
                </h2>
                <div className={isSeniorModern ? "space-y-8" : "space-y-4"}>
                  {page.content.experience.map((exp: any, idx: number) => (
                    <div key={idx} className={isSeniorModern ? "relative" : ""}>
                      <div className={isSeniorModern ? 
                        "flex justify-between items-start mb-3 bg-slate-50 p-4 rounded-lg" : 
                        "flex justify-between items-start mb-2"
                      }>
                        <div className="flex-1">
                          <h3 className={isSeniorModern ? 
                            "text-base font-bold text-slate-900 mb-1" : 
                            "text-sm font-semibold text-gray-900"
                          }>
                            {exp.title}
                          </h3>
                          <p className={isSeniorModern ? 
                            "text-sm font-semibold text-slate-700 mb-1" : 
                            "text-sm font-medium text-gray-800"
                          }>
                            {exp.company}
                          </p>
                          {exp.location && (
                            <p className={isSeniorModern ? 
                              "text-sm text-slate-600" : 
                              "text-xs text-gray-600"
                            }>
                              {exp.location}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <span className={isSeniorModern ? 
                            "bg-slate-800 text-white px-3 py-1 rounded text-sm font-medium" : 
                            "text-xs text-gray-600"
                          }>
                            {exp.dates || exp.duration}
                          </span>
                        </div>
                      </div>
                      {exp.description && Array.isArray(exp.description) && (
                        <ul className={isSeniorModern ? "space-y-2 ml-4" : "ml-4 space-y-1"}>
                          {exp.description.map((point: string, i: number) => (
                            <li key={i} className={isSeniorModern ? 
                              "text-sm text-gray-700 leading-relaxed flex items-start" : 
                              "text-sm text-gray-700"
                            }>
                              <span className={isSeniorModern ? 
                                "text-slate-600 mr-3 mt-1.5 font-bold" : ""
                              }>
                                {isSeniorModern ? "▸" : "•"}
                              </span>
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
            
            {/* Education Section */}
            {page.sections.includes('education') && page.content.education && (
              <div className={isSeniorModern ? "bg-white p-6 rounded-lg shadow-sm" : ""}>
                <h2 className={isSeniorModern ? 
                  "text-lg font-bold text-slate-800 mb-4 flex items-center" : 
                  "text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider"
                }>
                  {isSeniorModern && <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>}
                  EDUCATION
                </h2>
                <div className={isSeniorModern ? "space-y-4" : "space-y-2"}>
                  {page.content.education.map((edu: any, idx: number) => (
                    <div key={idx} className={isSeniorModern ? "bg-slate-50 p-4 rounded-lg" : "flex justify-between items-start"}>
                      <div>
                        <div className={isSeniorModern ? 
                          "font-bold text-slate-900 text-sm mb-1" : 
                          "text-sm font-semibold text-gray-900"
                        }>
                          {edu.degree}
                        </div>
                        <div className={isSeniorModern ? 
                          "text-slate-700 text-sm font-medium mb-1" : 
                          "text-sm text-gray-700"
                        }>
                          {edu.university || edu.institution}
                        </div>
                        {isSeniorModern && (
                          <p className="text-slate-600 text-sm">{edu.dates || edu.year}</p>
                        )}
                      </div>
                      {!isSeniorModern && (
                        <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Projects Section */}
            {page.sections.includes('projects') && page.content.projects && (
              <div className={isSeniorModern ? "bg-white p-6 rounded-lg shadow-sm" : ""}>
                <h2 className={isSeniorModern ? 
                  "text-lg font-bold text-slate-800 mb-4 flex items-center" : 
                  "text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider"
                }>
                  {isSeniorModern && <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>}
                  KEY PROJECTS
                </h2>
                <div className={isSeniorModern ? "space-y-4" : "space-y-3"}>
                  {page.content.projects.map((project: any, idx: number) => (
                    <div key={idx} className={isSeniorModern ? "border-l-4 border-indigo-500 pl-4 bg-indigo-50 p-4 rounded-r-lg" : ""}>
                      <h3 className={isSeniorModern ? "font-bold text-slate-900 mb-2 text-sm" : "font-semibold text-gray-900 text-sm mb-1"}>{project.name}</h3>
                      {project.description && (
                        <p className="text-sm text-gray-700 leading-relaxed mb-2">{project.description}</p>
                      )}
                      {project.technologies && (
                        <div className={isSeniorModern ? "flex flex-wrap gap-1 mt-2" : "text-xs text-gray-600"}>
                          {isSeniorModern ? (
                            (Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',').map((t: string) => t.trim())).map((tech: string, techIdx: number) => (
                              <span key={techIdx} className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                                {tech}
                              </span>
                            ))
                          ) : (
                            <><strong>Technologies:</strong> {Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}</>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Certifications Section */}
            {page.sections.includes('certifications') && page.content.certifications && (
              <div className={isSeniorModern ? "bg-white p-6 rounded-lg shadow-sm" : ""}>
                <h2 className={isSeniorModern ? 
                  "text-lg font-bold text-slate-800 mb-4 flex items-center" : 
                  "text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider"
                }>
                  {isSeniorModern && <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>}
                  CERTIFICATIONS
                </h2>
                <div className={isSeniorModern ? "grid grid-cols-1 md:grid-cols-2 gap-3" : "grid grid-cols-1 md:grid-cols-2 gap-2"}>
                  {page.content.certifications.map((cert: any, idx: number) => {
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

                    return isSeniorModern ? (
                      <div key={idx} className="bg-orange-50 border border-orange-200 rounded-md p-3 flex items-center">
                        <div className="w-3 h-3 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                        <div className="flex-1">
                          <span className="text-sm font-medium text-slate-700">{certName}</span>
                          {certDate && <div className="text-xs text-slate-500 mt-1">{certDate}</div>}
                        </div>
                      </div>
                    ) : (
                      <span key={idx} className="text-sm text-gray-700">• {certName}</span>
                    );
                  })}
                </div>
              </div>
            )}
            
          </div>
        </div>
      ))}
    </div>
  );
};

const ResumeTemplate2 = ({ data }: { data: any }) => {
  if (!data) return null;

  // Debug: Log the incoming data structure
  console.log('📝 [ResumeTemplate2] Incoming data:', {
    dataExists: !!data,
    dataKeys: data ? Object.keys(data) : [],
    name: data?.name,
    contactKeys: data?.contact ? Object.keys(data.contact) : [],
    summaryLength: data?.summary?.length || 0,
    skillsCount: Array.isArray(data?.skills) ? data.skills.length : 0,
    experienceCount: Array.isArray(data?.experience) ? data.experience.length : 0,
    educationCount: Array.isArray(data?.education) ? data.education.length : 0,
    certificationsCount: Array.isArray(data?.certifications) ? data.certifications.length : 0,
    certificationsRaw: data?.certifications,
    certificationsType: typeof data?.certifications,
    certificationsIsArray: Array.isArray(data?.certifications)
  });
  
  // Determine template style
  const isSeniorModern = data.style === 'senior-modern' ||
                         (data.templateName && data.templateName.includes('Senior Modern')) ||
                         (data.name && data.name.includes('Senior Modern'));

  const isConciseClassic = data.style === 'concise-classic' ||
                          (data.templateName && data.templateName.includes('Concise Classic')) ||
                          (data.name && data.name.includes('Concise Classic'));

  console.log('🎨 [ResumeTemplate2] Template style detection:', {
    dataStyle: data.style,
    dataName: data.name,
    templateName: data.templateName,
    isSeniorModern,
    isConciseClassic
  });

  // Apply trimming for Concise Classic
  const processedData = isConciseClassic ? trimForConciseClassic(data) : data;

  // Check if we should show the Gemini badge
  const shouldShowBadge = data.metadata?.source === 'gemini' && data.isOptimized === true;

  // Multi-page detection and handling
  const isMultiPage = shouldUseMultiPage(processedData);
  console.log(`📄 [ResumeTemplate2] Multi-page detection: ${isMultiPage ? 'YES' : 'NO'}`);
  console.log(`📄 [ResumeTemplate2] Processed data:`, {
    name: processedData.name,
    templateName: processedData.templateName,
    formatType: processedData.formatType,
    pageCount: processedData.pageCount,
    experienceCount: processedData.experience?.length,
    isConciseClassic,
    isSeniorModern
  });
  
  if (isMultiPage) {
    const pages = splitContentIntoPages(processedData);
    const templateStyle = isSeniorModern ? 'senior-modern' : isConciseClassic ? 'concise-classic' : 'original';
    
    console.log(`📄 [ResumeTemplate2] Rendering multi-page resume with ${pages.length} pages (style: ${templateStyle})`);
    console.log(`📄 [ResumeTemplate2] Pages content:`, pages.map(p => `Page ${p.pageNumber}: [${p.sections.join(', ')}]`));
    
    return (
      <div className="multi-page-resume">
        <MultiPageResumeTemplate 
          data={processedData} 
          pages={pages} 
          templateStyle={templateStyle} 
        />
      </div>
    );
  }

  if (isSeniorModern) {
    return (
      <div className="a4-page bg-gradient-to-br from-slate-50 to-gray-50">
        {/* Gemini Badge for Senior Modern */}
        {shouldShowBadge && (
          <div className="absolute top-4 right-4 z-10">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
              ✨ AI Optimized
            </div>
          </div>
        )}
        
        {/* Senior Modern Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white px-6 py-5 mb-4">
          <h1 className="text-2xl font-bold mb-3 tracking-wide">{processedData.name}</h1>
          <div className="flex flex-wrap gap-6 text-sm text-slate-200">
            {processedData.contact?.email && <span>{processedData.contact.email}</span>}
            {processedData.contact?.phone && <span>{processedData.contact.phone}</span>}
            {processedData.contact?.location && <span>{processedData.contact.location}</span>}
            {processedData.contact?.linkedin && <span>LinkedIn: {processedData.contact.linkedin}</span>}
          </div>
        </div>

        <div className="a4-content space-y-4 px-6 pb-6">
          {/* Executive Summary */}
          {processedData.summary && (
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-slate-600">
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center">
                <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>
                EXECUTIVE SUMMARY
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">{processedData.summary}</p>
            </div>
          )}

          {/* Core Competencies - Enhanced Skills Section */}
          {processedData.skills && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center">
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
          {processedData.experience && Array.isArray(processedData.experience) && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-8">
                {processedData.experience.map((exp: any, idx: number) => (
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
                    {exp.description && Array.isArray(exp.description) && (
                      <ul className="space-y-2 ml-4">
                        {exp.description.map((point: string, i: number) => (
                          <li key={i} className="text-sm text-gray-700 leading-relaxed flex items-start">
                            <span className="text-slate-600 mr-3 mt-1.5 font-bold">▸</span>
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

          {/* Education */}
          {processedData.education && Array.isArray(processedData.education) && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                EDUCATION
              </h2>
              <div className="space-y-4">
                {processedData.education.map((edu: any, idx: number) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-lg">
                    <h3 className="font-bold text-slate-900 text-sm mb-1">{edu.degree}</h3>
                    <p className="text-slate-700 text-sm font-medium mb-1">{edu.university || edu.institution}</p>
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
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center">
                <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {processedData.certifications.map((cert: any, idx: number) => {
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
          {processedData.projects && Array.isArray(processedData.projects) && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center">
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
                      <div className="flex flex-wrap gap-1 mt-2">
                        {(Array.isArray(project.technologies) ? project.technologies : project.technologies.split(',').map((t: string) => t.trim())).map((tech: string, techIdx: number) => (
                          <span key={techIdx} className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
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
        </div>
      </div>
    );
  }

  if (isConciseClassic) {
    return (
      <div className="a4-page bg-white">
        {/* Gemini Badge for Concise Classic */}
        {shouldShowBadge && (
          <div className="absolute top-4 right-4 z-10">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg">
              ✨ AI
            </div>
          </div>
        )}
        
        {/* Concise Classic Header */}
        <div className="text-center py-3 border-b border-gray-300 mb-3">
          <h1 className="text-xl font-bold text-gray-900 mb-2">{processedData.name}</h1>
          <div className="flex justify-center items-center space-x-4 text-sm text-gray-600 flex-wrap">
            {processedData.contact?.email && <span>{processedData.contact.email}</span>}
            {processedData.contact?.phone && <><span>•</span><span>{processedData.contact.phone}</span></>}
            {processedData.contact?.location && <><span>•</span><span>{processedData.contact.location}</span></>}
            {processedData.contact?.linkedin && <><span>•</span><span>LinkedIn: {processedData.contact.linkedin}</span></>}
          </div>
        </div>

        <div className="a4-content space-y-4 px-5 pb-5">
          {/* Professional Summary */}
          {processedData.summary && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">{processedData.summary}</p>
            </div>
          )}

          {/* Skills */}
          {processedData.skills && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                CORE SKILLS
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {(Array.isArray(processedData.skills) ? processedData.skills : processedData.skills.split(',').map((s: string) => s.trim())).map((skill: string, idx: number) => (
                  <span key={idx} className="text-sm text-gray-700">• {skill}</span>
                ))}
              </div>
            </div>
          )}

          {/* Professional Experience */}
          {processedData.experience && Array.isArray(processedData.experience) && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-4">
                {processedData.experience.map((exp: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-900">{exp.title}</h3>
                        <p className="text-sm font-medium text-gray-800">{exp.company}</p>
                        {exp.location && <p className="text-xs text-gray-600">{exp.location}</p>}
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-600">{exp.dates}</span>
                      </div>
                    </div>
                    {exp.description && Array.isArray(exp.description) && (
                      <ul className="ml-4 space-y-1">
                        {exp.description.map((point: string, i: number) => (
                          <li key={i} className="text-sm text-gray-700">• {point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {processedData.education && Array.isArray(processedData.education) && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                EDUCATION
              </h2>
              <div className="space-y-2">
                {processedData.education.map((edu: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{edu.degree}</div>
                      <div className="text-sm text-gray-700">{edu.university || edu.institution}</div>
                    </div>
                    <div className="text-xs text-gray-600">{edu.year || edu.dates}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {processedData.projects && Array.isArray(processedData.projects) && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                KEY PROJECTS
              </h2>
              <div className="space-y-3">
                {processedData.projects.map((project: any, idx: number) => (
                  <div key={idx}>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{project.name}</h3>
                    {project.description && (
                      <p className="text-sm text-gray-700 leading-relaxed mb-1">{project.description}</p>
                    )}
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

          {/* Certifications */}
          {processedData.certifications && Array.isArray(processedData.certifications) && processedData.certifications.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1 uppercase tracking-wider">
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {processedData.certifications.map((cert: any, idx: number) => {
                  // Handle both string and object formats consistently
                  let certName = '';

                  if (typeof cert === 'string') {
                    certName = cert;
                  } else if (cert && typeof cert === 'object') {
                    certName = cert.name || cert.title || String(cert);
                  } else {
                    certName = String(cert);
                  }

                  return (
                    <span key={idx} className="text-sm text-gray-700">• {certName}</span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Fallback template (should not be reached normally)
  return (
    <div className="a4-page bg-white">
      <div className="text-center py-4 border-b border-gray-300 mb-4">
        <h1 className="text-xl font-bold text-gray-900 mb-2">{processedData.name}</h1>
        <div className="flex justify-center items-center space-x-4 text-sm text-gray-600 flex-wrap">
          {processedData.contact?.email && <span>{processedData.contact.email}</span>}
          {processedData.contact?.phone && <><span>•</span><span>{processedData.contact.phone}</span></>}
          {processedData.contact?.location && <><span>•</span><span>{processedData.contact.location}</span></>}
        </div>
      </div>
      <div className="a4-content px-6 pb-6">
        <p className="text-red-600">Unknown template style: {data.style || data.name || 'undefined'}</p>
      </div>
    </div>
  );
};

export default ResumeTemplate2;