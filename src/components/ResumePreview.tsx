export default function ResumePreview() {
  return (
    <div className="w-full h-full">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 w-full max-w-lg mx-auto transition-transform duration-300 hover:shadow-3xl" style={{minHeight: 'fit-content'}}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-500 font-medium">Live Preview</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-500 rounded-full"></div>
            <span className="text-xs text-green-600 bg-gradient-to-r from-green-50 to-green-100 px-3 py-1 rounded-full font-semibold border border-green-200">
              AI Optimized
            </span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-600 text-white p-4 rounded-2xl mb-4 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-white opacity-5 rounded-full -ml-8 -mb-8"></div>
          <h2 className="text-xl font-bold mb-1">Sarah Johnson</h2>
          <p className="text-teal-100 text-sm font-medium mb-2">Senior Marketing Manager</p>
          <p className="text-teal-100 text-xs">sarah.johnson@email.com • (555) 123-4567</p>
        </div>

        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center border-b border-gray-100 pb-1">
              <div className="w-4 h-4 bg-teal-100 rounded mr-2 flex items-center justify-center">
                <span className="text-teal-600 text-xs">📋</span>
              </div>
              PROFESSIONAL SUMMARY
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg">
              Results-driven marketing professional with <strong className="text-gray-800">8+ years</strong> driving revenue growth through data-driven campaigns. Expertise in digital marketing, team leadership, and ROI optimization.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-100 pb-1">EXPERIENCE</h3>
            <div className="space-y-2">
              <div className="border-l-2 border-teal-200 pl-4">
                <h4 className="text-xs font-bold text-teal-700">Senior Marketing Manager</h4>
                <p className="text-xs text-blue-600 font-medium mb-1">TechCorp • 2021-Present</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="flex items-start"><span className="text-teal-500 mr-1">•</span>Increased lead generation by <strong>40%</strong> through targeted campaigns</li>
                  <li className="flex items-start"><span className="text-teal-500 mr-1">•</span>Managed <strong>$2M</strong> marketing budget with 20% cost reduction</li>
                  <li className="flex items-start"><span className="text-teal-500 mr-1">•</span>Led cross-functional team of <strong>12 members</strong></li>
                </ul>
              </div>
              
              <div className="border-l-2 border-gray-200 pl-4">
                <h4 className="text-xs font-bold text-teal-700">Marketing Specialist</h4>
                <p className="text-xs text-blue-600 font-medium mb-1">StartupXYZ • 2019-2021</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="flex items-start"><span className="text-teal-500 mr-1">•</span>Developed content strategy increasing engagement by <strong>200%</strong></li>
                  <li className="flex items-start"><span className="text-teal-500 mr-1">•</span>Implemented SEO best practices improving organic traffic</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-100 pb-1">KEY SKILLS</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border border-teal-200">Digital Marketing</span>
              <span className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border border-teal-200">SEO/SEM</span>
              <span className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border border-teal-200">Analytics</span>
              <span className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border border-teal-200">Team Leadership</span>
              <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border border-blue-200">A/B Testing</span>
              <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border border-blue-200">CRM</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-2 border-b border-gray-100 pb-1">EDUCATION</h3>
            <div className="bg-gray-50 p-3 rounded-lg">
              <h4 className="text-xs font-bold text-teal-700">MBA, Marketing</h4>
              <p className="text-xs text-blue-600 font-medium">University of Business • 2019</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}