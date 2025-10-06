import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';

export default function CareerGuide() {
  const navigate = useNavigate();

  const guides = [
    {
      id: 1,
      title: 'Define Your Career Goals',
      description: 'Start your career journey with clarity and direction.',
      steps: [
        'Assess your strengths, interests, and values',
        'Research different career paths and industries',
        'Set short-term and long-term career goals',
        'Create a personal development plan'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      title: 'Build Essential Skills',
      description: 'Develop the skills employers are looking for.',
      steps: [
        'Identify in-demand skills in your target industry',
        'Take online courses and earn certifications',
        'Work on personal projects to gain practical experience',
        'Develop soft skills like communication and leadership'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      title: 'Network Strategically',
      description: 'Build meaningful professional connections.',
      steps: [
        'Attend industry events and conferences',
        'Join professional associations and online communities',
        'Connect with professionals on LinkedIn',
        'Seek mentorship from experienced professionals'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      title: 'Craft Your Personal Brand',
      description: 'Stand out in the job market with a strong personal brand.',
      steps: [
        'Define your unique value proposition',
        'Create a professional online presence',
        'Develop thought leadership through content creation',
        'Maintain consistency across all platforms'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: 'from-teal-500 to-teal-600'
    },
    {
      id: 5,
      title: 'Master the Job Search',
      description: 'Find and apply for the right opportunities.',
      steps: [
        'Research companies that align with your values',
        'Customize your resume and cover letter for each application',
        'Use job boards, company websites, and networking',
        'Follow up professionally after applications'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 6,
      title: 'Ace the Interview Process',
      description: 'Prepare thoroughly and make a great impression.',
      steps: [
        'Research the company and role extensively',
        'Practice common interview questions',
        'Prepare thoughtful questions to ask the interviewer',
        'Send thank-you notes after interviews'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 7,
      title: 'Negotiate Your Offer',
      description: 'Get the compensation and benefits you deserve.',
      steps: [
        'Research industry salary standards for your role',
        'Know your minimum acceptable salary',
        'Consider the entire compensation package',
        'Practice negotiation conversations confidently'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 8,
      title: 'Succeed in Your New Role',
      description: 'Make a strong start and set yourself up for growth.',
      steps: [
        'Learn company culture and expectations quickly',
        'Build relationships with colleagues and stakeholders',
        'Set clear goals with your manager',
        'Seek feedback and opportunities for development'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      color: 'from-red-500 to-red-600'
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
            <span className="text-teal-700 text-sm font-semibold tracking-wide">YOUR ROADMAP TO SUCCESS</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            Complete{' '}
            <span className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Career Guide
            </span>
          </h1>

          <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto font-light">
            Navigate your career journey with confidence. From setting goals to landing your dream job and beyond, this comprehensive guide has everything you need to succeed.
          </p>
        </div>

        {/* Career Path Timeline */}
        <div className="mb-16">
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-teal-200 to-cyan-200 h-full"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {guides.map((guide, index) => (
                <div
                  key={guide.id}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className="flex-1 w-full">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className={`w-14 h-14 bg-gradient-to-br ${guide.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                          <div className="text-white">
                            {guide.icon}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className={`w-8 h-8 bg-gradient-to-br ${guide.color} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                              {guide.id}
                            </span>
                            <h3 className="text-2xl font-bold text-gray-900">{guide.title}</h3>
                          </div>
                          <p className="text-gray-600 leading-relaxed">{guide.description}</p>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {guide.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start space-x-3">
                            <div className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                              <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                              </svg>
                            </div>
                            <span className="text-gray-700 flex-1">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden lg:block flex-shrink-0">
                    <div className={`w-16 h-16 bg-gradient-to-br ${guide.color} rounded-full flex items-center justify-center shadow-xl border-4 border-white z-10`}>
                      <span className="text-white text-xl font-bold">{guide.id}</span>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Start Your Career Journey Today
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Take the first step towards your dream career. Create a professional resume that showcases your potential.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => navigate('/optimize')}
              className="bg-white text-teal-600 hover:bg-teal-50 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Create Your Resume</span>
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
