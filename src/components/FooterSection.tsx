import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function FooterSection() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle subscription logic here
    console.log('Subscribing email:', email)
    setEmail('')
  }

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  return (
    <footer id="footer" className="mt-20">
      {/* CTA Banner Section */}
      <div className="bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 text-white">
        <div className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-16 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Left Content */}
            <div className="text-center lg:text-left mb-8 lg:mb-0">
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
                Ready to 10x your job search?
              </h2>
              <p className="text-teal-100 text-lg mb-6 max-w-lg">
                Join millions of professionals who've landed their dream jobs with AI-optimized resumes.
              </p>
              
              {/* Statistics */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 text-center">
                <div>
                  <div className="flex items-center justify-center lg:justify-start space-x-1">
                    <svg className="w-5 h-5 text-teal-200" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span className="text-2xl font-bold">50K+</span>
                  </div>
                  <p className="text-teal-200 text-sm">Happy Users</p>
                </div>
                <div>
                  <div className="flex items-center justify-center lg:justify-start space-x-1">
                    <svg className="w-5 h-5 text-teal-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-2xl font-bold">4.9</span>
                  </div>
                  <p className="text-teal-200 text-sm">Average Rating</p>
                </div>
                <div>
                  <div className="flex items-center justify-center lg:justify-start space-x-1">
                    <svg className="w-5 h-5 text-teal-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-2xl font-bold">85%</span>
                  </div>
                  <p className="text-teal-200 text-sm">Success Stories</p>
                </div>
              </div>
            </div>

            {/* Right Action */}
            <div className="flex items-center">
              <button className="bg-white text-teal-600 hover:bg-teal-50 px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 hover:rotate-1 flex items-center space-x-3 border-2 border-white hover:border-teal-100 group">
                <svg className="w-6 h-6 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="tracking-wide">Start Free Now</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-white border-t border-gray-100">
        <div className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-16 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">R</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">ResumeBot</h3>
                  <p className="text-xs text-gray-500">AI Resume Optimizer</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Transform your resume with AI-powered optimization. Get noticed by recruiters and land more interviews with professionally crafted, ATS-friendly resumes.
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-green-600" fill="currentColor" viewBox="0 0 8 8">
                      <circle cx="4" cy="4" r="3"/>
                    </svg>
                  </div>
                  <span>100% Secure</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-blue-600" fill="currentColor" viewBox="0 0 8 8">
                      <circle cx="4" cy="4" r="3"/>
                    </svg>
                  </div>
                  <span>No Signup Required</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-4 h-4 bg-orange-100 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-orange-600" fill="currentColor" viewBox="0 0 8 8">
                      <circle cx="4" cy="4" r="3"/>
                    </svg>
                  </div>
                  <span>Instant Results</span>
                </div>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-bold text-gray-900 mb-4">PRODUCT</h4>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => scrollToSection('templates')}
                    className="text-gray-600 hover:text-teal-600 transition-colors duration-200 text-left"
                  >
                    Templates
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('pricing')}
                    className="text-gray-600 hover:text-teal-600 transition-colors duration-200 text-left"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <Link to="/coming-soon" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/coming-soon" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Examples
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="font-bold text-gray-900 mb-4">RESOURCES</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/resume-tips" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Resume Tips
                  </Link>
                </li>
                <li>
                  <Link to="/career-guide" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Career Guide
                  </Link>
                </li>
                <li>
                  <Link to="/ats-guide" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    ATS Guide
                  </Link>
                </li>
                <li>
                  <Link to="/job-search" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Job Search
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="font-bold text-gray-900 mb-4">SUPPORT</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/coming-soon" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Help Center
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('footer')}
                    className="text-gray-600 hover:text-teal-600 transition-colors duration-200 text-left"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <Link to='/refund-policy' className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link to="/coming-soon" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/coming-soon" className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                    Status
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="border-t border-gray-100 pt-12 mt-12">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="mb-6 lg:mb-0">
                <h4 className="font-bold text-gray-900 mb-2">Stay ahead in your career</h4>
                <p className="text-gray-600 text-sm">
                  Get exclusive resume tips, job search strategies, and career insights delivered to your inbox.
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent w-80 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
                >
                  <span>Subscribe</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-6 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>© 2025 ResumeBot. All rights reserved.</span>
              <a href="#" className="hover:text-gray-700 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-gray-700 transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-gray-700 transition-colors duration-200">Security</a>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Follow us:</span>
              <div className="flex items-center space-x-3">
                <a href="#" className="w-8 h-8 bg-gray-200 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-200 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-200 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378 0 0-.605 2.323-.75 2.86-.271 1.011-1.027 2.282-1.53 3.056C9.09 23.73 10.51 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-200 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.07 0C5.419 0 0 5.419 0 12.07s5.419 12.07 12.07 12.07 12.07-5.419 12.07-12.07S18.721 0 12.07 0zm5.99 9.397c-.001.702-.132 1.381-.386 2.007l-.748-.348a4.61 4.61 0 00.28-1.532c0-.702-.159-1.368-.44-1.965l.748-.348c.35.675.546 1.448.546 2.186zm-2.159-3.955l-.748.348a4.61 4.61 0 00-1.532-.28c-.702 0-1.368.159-1.965.44l-.348-.748c.675-.35 1.448-.546 2.186-.546.756 0 1.476.189 2.097.525l.31-.169zm-5.752 3.607c.001-.702.132-1.381.386-2.007l.748.348a4.61 4.61 0 00-.28 1.532c0 .702.159 1.368.44 1.965l-.748.348c-.35-.675-.546-1.448-.546-2.186z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      <p className='text-center text-gray-600 font-semibold mb-2 underline'>This website is operated and managed by Mishra N</p>
      </div>
    </footer>
  )
}