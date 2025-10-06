export default function PricingSection() {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Resume Building',
      description: 'Smart content optimization and formatting'
    },
    {
      icon: '⭐',
      title: 'All Premium Templates',
      description: 'Access to 50+ professional designs'
    },
    {
      icon: '♾️',
      title: 'Unlimited Resume Generation',
      description: 'Create multiple versions without limits'
    },
    {
      icon: '📧',
      title: 'Multiple Export Formats',
      description: 'PDF, Word, and other popular formats'
    },
    {
      icon: '🔍',
      title: 'ATS Optimization',
      description: 'Ensure compatibility with tracking systems'
    },
    {
      icon: '📈',
      title: 'Keyword Analysis',
      description: 'Job-specific keyword recommendations'
    },
    {
      icon: '🎯',
      title: 'Real-time Optimization',
      description: 'Instant feedback and suggestions'
    },
    {
      icon: '🛠️',
      title: 'Priority Support',
      description: '24/7 customer assistance'
    }
  ]

  return (
    <section id="pricing" className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-16 max-w-7xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 px-4 py-2 rounded-full mb-6 shadow-sm">
          <div className="w-5 h-5 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"/>
            </svg>
          </div>
          <span className="text-teal-700 text-sm font-semibold tracking-wide">One-Time Payment</span>
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-5 leading-tight tracking-tight">
          Simple, Affordable Pricing
        </h2>
        
        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto font-light">
          Get lifetime access to our AI-powered resume builder with all premium
          features included.
        </p>
      </div>

      {/* Pricing Card */}
      <div className="max-w-2xl mx-auto mb-16">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 relative overflow-hidden">
          {/* Most Popular Badge */}
          <div className="absolute top-4 right-4">
            <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
              Most Popular Choice
            </div>
          </div>

          {/* Pricing Header */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Resume Builder Pro</h3>
            <div className="flex items-baseline justify-center space-x-2">
              <span className="text-4xl font-extrabold text-teal-600">₹199</span>
              <span className="text-lg text-gray-500 line-through">₹999</span>
              <span className="bg-green-100 text-green-800 text-sm font-semibold px-2 py-1 rounded-full">80% OFF</span>
            </div>
            <p className="text-gray-600 text-sm mt-2">One-time payment • Lifetime access • No recurring fees</p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3 group">
                <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center group-hover:bg-teal-100 transition-colors duration-200">
                  <span className="text-lg">{feature.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm">{feature.title}</h4>
                  <p className="text-gray-600 text-xs">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button className="w-full bg-gradient-to-r from-teal-500 via-teal-600 to-teal-700 hover:from-teal-600 hover:via-teal-700 hover:to-teal-800 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:rotate-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Get Started - Pay ₹199 Once</span>
          </button>

          {/* Guarantee */}
          <div className="flex items-center justify-center space-x-6 mt-6 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <span className="font-medium">Instant access</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                </svg>
              </div>
              <span className="font-medium">No hidden fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <span className="font-medium">Secure payment</span>
            </div>
          </div>
        </div>
      </div>

      {/* Success Statistics */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-8">Join 10,000+ Job Seekers Who Got Hired</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center group">
            <div className="text-5xl font-extrabold text-teal-600 mb-2 group-hover:scale-110 transition-transform duration-200">95%</div>
            <div className="text-lg font-semibold text-gray-900 mb-1">ATS Pass Rate</div>
            <div className="text-sm text-gray-600">Successfully pass applicant tracking systems</div>
          </div>
          
          <div className="text-center group">
            <div className="text-5xl font-extrabold text-green-600 mb-2 group-hover:scale-110 transition-transform duration-200">2.5x</div>
            <div className="text-lg font-semibold text-gray-900 mb-1">More Interviews</div>
            <div className="text-sm text-gray-600">Get significantly more interview calls</div>
          </div>
          
          <div className="text-center group">
            <div className="text-5xl font-extrabold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-200">85%</div>
            <div className="text-lg font-semibold text-gray-900 mb-1">Got Job Offers</div>
            <div className="text-sm text-gray-600">Landed their dream job within 3 months</div>
          </div>
        </div>
        
        {/* Testimonial */}
        <div className="mt-12 max-w-3xl mx-auto">
          <blockquote className="text-lg text-gray-600 italic leading-relaxed">
            "The AI Resume Builder helped me land my dream job in just 2 weeks!" - Sarah, Software Engineer
          </blockquote>
        </div>
      </div>
    </section>
  )
}