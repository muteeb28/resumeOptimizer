import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';

export default function ATSGuide() {
  const navigate = useNavigate();

  const sections = [
    {
      id: 1,
      title: 'What is an ATS?',
      description: 'Applicant Tracking Systems (ATS) are software applications that help employers manage the recruitment process by automatically filtering and ranking resumes based on specific criteria.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: 'from-blue-500 to-blue-600',
      content: [
        'Used by 99% of Fortune 500 companies',
        'Scans and parses resume content automatically',
        'Ranks candidates based on keyword matching',
        'Filters out unqualified applicants before human review'
      ]
    },
    {
      id: 2,
      title: 'How ATS Works',
      description: 'Understanding the ATS screening process helps you optimize your resume effectively.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600',
      content: [
        'Resume is uploaded to the ATS database',
        'System parses and extracts key information',
        'Content is matched against job requirements',
        'Resumes are ranked based on relevance score',
        'Top-ranked resumes are forwarded to recruiters'
      ]
    },
    {
      id: 3,
      title: 'Formatting Best Practices',
      description: 'Proper formatting ensures your resume is correctly parsed by ATS software.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      color: 'from-green-500 to-green-600',
      content: [
        'Use standard fonts (Arial, Calibri, Times New Roman)',
        'Avoid headers, footers, text boxes, and tables',
        'Save as .docx or PDF as specified by employer',
        'Use standard section headings (Work Experience, Education)',
        'Avoid graphics, images, and special characters'
      ]
    },
    {
      id: 4,
      title: 'Keyword Optimization',
      description: 'Strategic keyword use significantly improves your ATS ranking.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
      color: 'from-teal-500 to-teal-600',
      content: [
        'Mirror keywords from the job description',
        'Include industry-specific terminology',
        'Use both acronyms and full terms (e.g., "AI" and "Artificial Intelligence")',
        'Incorporate relevant skills, tools, and certifications',
        'Place keywords naturally throughout your resume'
      ]
    },
    {
      id: 5,
      title: 'Common ATS Mistakes to Avoid',
      description: 'These errors can cause your resume to be rejected automatically.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      color: 'from-red-500 to-red-600',
      content: [
        'Using non-standard section headings',
        'Submitting resume as an image or scanned PDF',
        'Including relevant information only in headers/footers',
        'Using overly creative or complex formatting',
        'Spelling job titles or skills incorrectly',
        'Leaving out important keywords from the job posting'
      ]
    },
    {
      id: 6,
      title: 'Testing Your ATS Compatibility',
      description: 'Verify that your resume passes ATS screening before submitting.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-orange-500 to-orange-600',
      content: [
        'Use online ATS resume scanners and checkers',
        'Copy-paste your resume into a plain text file to check parsing',
        'Ensure all text is selectable in your PDF',
        'Ask someone to review your resume for readability',
        'Test with multiple ATS-friendly resume templates'
      ]
    }
  ];

  const stats = [
    {
      value: '75%',
      label: 'Resumes Rejected by ATS',
      description: 'Never seen by human recruiters'
    },
    {
      value: '98%',
      label: 'Fortune 500 Use ATS',
      description: 'ATS is industry standard'
    },
    {
      value: '60%',
      label: 'Keywords Match Required',
      description: 'For top ATS ranking'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-16 max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 px-6 py-3 rounded-full mb-6 shadow-sm">
            <div className="w-5 h-5 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center animate-pulse">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
            </div>
            <span className="text-teal-700 text-sm font-semibold tracking-wide">BEAT THE BOTS</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            Complete{' '}
            <span className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              ATS Guide
            </span>
          </h1>

          <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto font-light">
            Master Applicant Tracking Systems and ensure your resume gets past the digital gatekeepers. Learn how to optimize your resume for ATS while maintaining readability for human recruiters.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-5xl font-extrabold bg-gradient-to-r from-teal-500 to-cyan-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-bold text-gray-900 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Guide Sections */}
        <div className="space-y-8 mb-16">
          {sections.map((section) => (
            <div
              key={section.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-start space-x-6 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  <div className="text-white">
                    {section.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg mb-6">{section.description}</p>

                  <ul className="space-y-3">
                    {section.content.map((item, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                          <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                          </svg>
                        </div>
                        <span className="text-gray-700 flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pro Tip Section */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-100 rounded-2xl p-8 mb-16">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pro Tip</h3>
              <p className="text-gray-700 leading-relaxed">
                Our AI-powered resume optimizer automatically applies all ATS best practices, ensuring your resume passes through applicant tracking systems while maintaining professional formatting for human readers. Skip the manual optimization and let our technology do the work for you.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Make Your Resume ATS-Friendly Now
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Let our AI optimizer automatically format your resume for maximum ATS compatibility while keeping it visually appealing for recruiters.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => navigate('/optimize')}
              className="bg-white text-teal-600 hover:bg-teal-50 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Optimize for ATS Free</span>
            </button>
            <button
              onClick={() => navigate('/resume-tips')}
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Resume Tips</span>
            </button>
          </div>
        </div>
      </section>

      <FooterSection />

      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
    </div>
  );
}
