import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ResumePreview from '../components/ResumePreview'
import TemplatesSection from '../components/TemplatesSection'
import PricingSection from '../components/PricingSection'
import FooterSection from '../components/FooterSection'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50">
      <Header />
      <main className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-6 max-w-7xl min-h-[calc(100vh-80px)] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          <HeroSection />
          <ResumePreview />
        </div>
      </main>
      
      <TemplatesSection />
      
      <PricingSection />
      
      <FooterSection />
      
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
    </div>
  )
}