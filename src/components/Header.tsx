import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <nav className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-5 flex items-center justify-between max-w-7xl">
        <div 
          className="flex items-center space-x-3 cursor-pointer" 
          onClick={() => navigate('/')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">R</span>
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-900">ResumeBot</h1>
            <p className="text-xs text-gray-500 -mt-0.5">AI Resume Optimizer</p>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center space-x-8">
          <button 
            onClick={() => navigate('/')} 
            className={`${location.pathname === '/' ? 'text-teal-600' : 'text-gray-600 hover:text-gray-800'} hover:text-teal-700 font-semibold transition-colors duration-200 flex items-center`}
          >
            <svg className="w-4 h-4 mr-1 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
            </svg>
            Home
          </button>
          <a href="#" className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200">Pricing</a>
          <a href="#" className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200">About</a>
          <a href="#" className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200">FAQ</a>
          <a href="#" className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200">Contact</a>
        </div>

        <div className="flex items-center space-x-3">
          <button className="lg:hidden text-gray-600 hover:text-gray-800 p-2 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button 
            onClick={() => navigate('/optimize')}
            className="hidden sm:flex bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span className="hidden md:block">Upload Resume</span>
            <span className="md:hidden">Upload</span>
          </button>
          <button 
            onClick={() => navigate('/optimize')}
            className="sm:hidden bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white p-3 rounded-xl shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </button>
          <button className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 border border-gray-200 hover:border-gray-300 rounded-xl px-3 py-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span className="font-medium">Dashboard</span>
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white text-sm font-semibold">M</span>
            </div>
          </button>
          <div className="md:hidden w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white text-sm font-semibold">M</span>
          </div>
        </div>
      </nav>
    </header>
  )
}