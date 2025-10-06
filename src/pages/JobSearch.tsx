import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';

export default function JobSearch() {
  const navigate = useNavigate();

  const strategies = [
    {
      id: 1,
      title: 'Define Your Job Search Strategy',
      description: 'Start with a clear plan to make your job search more effective and focused.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      color: 'from-blue-500 to-blue-600',
      tips: [
        'Identify your target roles and industries',
        'Set realistic goals and timelines',
        'Determine your must-haves vs. nice-to-haves',
        'Create a dedicated job search schedule'
      ]
    },
    {
      id: 2,
      title: 'Leverage Multiple Job Boards',
      description: 'Cast a wide net by using various job search platforms and resources.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600',
      tips: [
        'Use LinkedIn, Indeed, Glassdoor, and niche job boards',
        'Check company career pages directly',
        'Set up job alerts for your target positions',
        'Explore industry-specific platforms and forums'
      ]
    },
    {
      id: 3,
      title: 'Network Strategically',
      description: '70% of jobs are found through networking. Make it work for you.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-green-500 to-green-600',
      tips: [
        'Reach out to former colleagues and classmates',
        'Attend industry events and job fairs',
        'Engage with professionals on LinkedIn',
        'Join relevant professional associations',
        'Request informational interviews'
      ]
    },
    {
      id: 4,
      title: 'Optimize Your Online Presence',
      description: 'Recruiters research candidates online. Make sure you shine.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      color: 'from-teal-500 to-teal-600',
      tips: [
        'Create a compelling LinkedIn profile',
        'Build a professional portfolio or personal website',
        'Clean up your social media profiles',
        'Share industry-relevant content and insights',
        'Get recommendations and endorsements'
      ]
    },
    {
      id: 5,
      title: 'Customize Every Application',
      description: 'Generic applications rarely succeed. Tailor each one to the specific role.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      color: 'from-orange-500 to-orange-600',
      tips: [
        'Research the company and role thoroughly',
        'Match your resume keywords to the job description',
        'Write a customized cover letter for each application',
        'Highlight relevant achievements and skills',
        'Follow application instructions precisely'
      ]
    },
    {
      id: 6,
      title: 'Track Your Applications',
      description: 'Stay organized and follow up effectively with a tracking system.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      color: 'from-pink-500 to-pink-600',
      tips: [
        'Create a spreadsheet to log all applications',
        'Record company names, positions, and dates applied',
        'Set reminders for follow-ups',
        'Note contact information and interview details',
        'Track outcomes to refine your strategy'
      ]
    },
    {
      id: 7,
      title: 'Prepare for Interviews',
      description: 'Landing an interview is half the battle. Be ready to impress.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      color: 'from-red-500 to-red-600',
      tips: [
        'Research the company culture and recent news',
        'Practice common interview questions',
        'Prepare STAR method examples of your achievements',
        'Dress professionally and arrive early',
        'Prepare thoughtful questions for the interviewer'
      ]
    },
    {
      id: 8,
      title: 'Follow Up Professionally',
      description: 'Persistence and professionalism can set you apart from other candidates.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: 'from-yellow-500 to-yellow-600',
      tips: [
        'Send thank-you emails within 24 hours of interviews',
        'Follow up on applications after 1-2 weeks',
        'Keep communications brief and professional',
        'Express continued interest and enthusiasm',
        'Don\'t be discouraged by rejections - keep going'
      ]
    }
  ];

  const topJobBoards = [
    { name: 'LinkedIn', url: '#', description: 'Professional networking and job search' },
    { name: 'Indeed', url: '#', description: 'Largest job search engine' },
    { name: 'Glassdoor', url: '#', description: 'Jobs with company reviews and salaries' },
    { name: 'Monster', url: '#', description: 'Comprehensive job listings' },
    { name: 'ZipRecruiter', url: '#', description: 'AI-powered job matching' },
    { name: 'CareerBuilder', url: '#', description: 'Wide range of opportunities' }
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
            <span className="text-teal-700 text-sm font-semibold tracking-wide">LAND YOUR DREAM JOB</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            Complete{' '}
            <span className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Job Search Guide
            </span>
          </h1>

          <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto font-light">
            Master the job search process with proven strategies. From finding opportunities to landing offers, this guide covers everything you need to succeed in your job hunt.
          </p>
        </div>

        {/* Strategies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {strategies.map((strategy) => (
            <div
              key={strategy.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${strategy.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {strategy.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{strategy.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{strategy.description}</p>
                </div>
              </div>

              <ul className="space-y-3 ml-0 pl-0">
                {strategy.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700 text-sm flex-1">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Top Job Boards Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Top Job Search Platforms</h2>
            <p className="text-gray-600 text-lg">Start your search on these popular job boards</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topJobBoards.map((board, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 group cursor-pointer"
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{board.name}</h3>
                </div>
                <p className="text-gray-600 text-sm">{board.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Start Your Job Search with a Winning Resume
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Before you apply, make sure your resume is optimized to pass ATS screening and impress recruiters. Create a professional resume in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => navigate('/optimize')}
              className="bg-white text-teal-600 hover:bg-teal-50 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Create Your Resume Now</span>
            </button>
            <button
              onClick={() => navigate('/ats-guide')}
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>ATS Guide</span>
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
