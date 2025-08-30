import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();
  
  const handleOptimizeClick = () => {
    navigate('/optimize');
  };

  const handleShortlistingClick = () => {
    // Add functionality to handle shortlisting analysis
    console.log('Check Shortlisting clicked');
  };

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 px-4 py-2 rounded-full mb-6 shadow-sm">
          <div className="w-5 h-5 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center animate-pulse">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
            </svg>
          </div>
          <span className="text-teal-700 text-sm font-semibold tracking-wide">AI-Powered Resume Optimizer</span>
        </div>
        
        <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-5 leading-tight tracking-tight">
          Transform Your Resume With{' '}
          <span className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            AI-Powered Excellence
          </span>
        </h1>
        
        <p className="text-gray-600 text-lg leading-relaxed mb-8 font-light">
          Upload your resume, select your target role, and receive an AI-optimized version that captures recruiter attention and effortlessly passes ATS screening.
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-transform duration-200">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200">
            <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <span className="text-gray-800 font-semibold text-lg block">Rewrite resumes in seconds, not hours</span>
            <span className="text-gray-500 text-sm">Lightning-fast AI optimization</span>
          </div>
        </div>
        
        <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-transform duration-200">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200">
            <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <div>
            <span className="text-gray-800 font-semibold text-lg block">Optimize with role-specific keywords</span>
            <span className="text-gray-500 text-sm">Tailored for your target position</span>
          </div>
        </div>
        
        <div className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-transform duration-200">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200">
            <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <span className="text-gray-800 font-semibold text-lg block">Beat ATS scans and get noticed</span>
            <span className="text-gray-500 text-sm">Guaranteed compatibility</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
        <button 
          onClick={handleOptimizeClick}
          onKeyDown={(e) => handleKeyDown(e, handleOptimizeClick)}
          className="group relative overflow-hidden bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 hover:from-teal-600 hover:via-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-base flex items-center space-x-2 shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-500 hover:-rotate-1 border-2 border-white/20 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-cyan-500/50 focus:scale-105 active:scale-95"
          aria-label="Optimize your resume for free with AI-powered enhancements"
          role="button"
          tabIndex={0}
        >
          {/* Animated background shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          
          {/* Pulsing glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-400/50 via-cyan-400/50 to-blue-400/50 blur-xl opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500 -z-10"></div>
          
          <div className="relative flex items-center space-x-3">
            {/* Icon with rotation animation */}
            <div className="w-6 h-6 relative">
              <svg className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {/* Sparkle effect */}
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"></div>
            </div>
            
            <span className="relative">
              Optimize Your Resume Free
              {/* Underline animation */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-white/80 group-hover:w-full transition-all duration-300"></div>
            </span>
            
            {/* Arrow with slide animation */}
            <div className="relative overflow-hidden">
              <svg className="w-5 h-5 transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <svg className="w-5 h-5 absolute top-0 left-0 transform -translate-x-6 group-hover:translate-x-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
          
          {/* Success indicator */}
          <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
        </button>
        
        <button 
          onClick={handleShortlistingClick}
          onKeyDown={(e) => handleKeyDown(e, handleShortlistingClick)}
          className="group relative text-teal-600 hover:text-white font-medium flex items-center space-x-2 border-2 border-teal-200 hover:border-teal-400 px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-gradient-to-r hover:from-teal-500 hover:to-teal-600 hover:shadow-md hover:shadow-teal-500/25 hover:scale-105 overflow-hidden focus:outline-none focus:ring-4 focus:ring-teal-500/30 focus:scale-105 active:scale-95"
          aria-label="Check your resume's shortlisting chances and get detailed analysis"
          role="button"
          tabIndex={0}
        >
          {/* Background slide effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-teal-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          
          <div className="relative flex items-center space-x-3">
            {/* Icon with bounce effect */}
            <div className="w-5 h-5 relative">
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              {/* Notification dot */}
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-300"></div>
            </div>
            
            <span className="relative font-medium">
              Check Shortlisting Chances
              {/* Subtle underline */}
              <div className="absolute bottom-0 left-0 w-0 h-px bg-current opacity-50 group-hover:w-full transition-all duration-300"></div>
            </span>
            
            {/* Chevron with slide animation */}
            <div className="w-4 h-4 relative overflow-hidden">
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </button>
      </div>

      <div className="flex items-center space-x-8 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
          </div>
          <span className="font-medium">No signup required</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
            </svg>
          </div>
          <span className="font-medium">100% secure</span>
        </div>
      </div>
    </div>
  )
}