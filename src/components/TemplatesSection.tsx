import { useState } from 'react'
import TemplatePreview from './TemplatePreview'
import TemplateModal from './TemplateModal'

interface Template {
  id: number;
  name: string;
  category: string;
  rating: number;
  downloads: string;
  description: string;
  tags: string[];
  badge: string | null;
  badgeColor: string;
}

const templates: Template[] = [
  {
    id: 1,
    name: 'Classic Professional',
    category: 'professional',
    rating: 4.8,
    downloads: '12.3k downloads',
    description: 'Traditional resume format trusted by Fortune 500 companies. Clean structure with clear sections and professional typography.',
    tags: ['ATS Friendly', 'Traditional Layout', 'Corporate Ready', 'Multi-Section'],
    badge: 'Most Popular',
    badgeColor: 'bg-orange-500'
  },
  {
    id: 2,
    name: 'Modern Minimal',
    category: 'modern',
    rating: 4.7,
    downloads: '8.9k downloads',
    description: 'Contemporary design focused on readability and white space. Perfect for tech professionals and creative roles.',
    tags: ['Clean Design', 'Typography Focus', 'Single Column', 'Modern Layout'],
    badge: 'Trending',
    badgeColor: 'bg-blue-500'
  },
  {
    id: 3,
    name: 'Corporate Executive',
    category: 'corporate',
    rating: 4.9,
    downloads: '15.7k downloads',
    description: 'Premium corporate template with blue accent colors. Designed for senior executives and C-level positions.',
    tags: ['Executive Level', 'Corporate Brand', 'Premium Design', 'Leadership Focus'],
    badge: 'Top Rated',
    badgeColor: 'bg-green-500'
  },
  {
    id: 4,
    name: 'Creative Timeline',
    category: 'creative',
    rating: 4.6,
    downloads: '6.2k downloads',
    description: 'Visual timeline layout with creative elements. Ideal for designers, marketers, and creative professionals.',
    tags: ['Visual Timeline', 'Creative Layout', 'Portfolio Style', 'Color Accents'],
    badge: null,
    badgeColor: ''
  },
  {
    id: 5,
    name: 'Executive Premium',
    category: 'executive',
    rating: 4.8,
    downloads: '11.4k downloads',
    description: 'Luxury executive template with premium styling and achievement highlights. Perfect for CEO and senior leadership roles.',
    tags: ['Premium Style', 'Achievement Focus', 'Executive Brand', 'Luxury Design'],
    badge: 'New',
    badgeColor: 'bg-purple-500'
  },
  {
    id: 6,
    name: 'Tech Specialist',
    category: 'modern',
    rating: 4.5,
    downloads: '7.8k downloads',
    description: 'Modern template optimized for software engineers and tech professionals. Features clean code-like structure.',
    tags: ['Tech Optimized', 'Skills Focus', 'Modern Design', 'Developer Ready'],
    badge: null,
    badgeColor: ''
  },
  {
    id: 7,
    name: 'Sales Executive',
    category: 'professional',
    rating: 4.7,
    downloads: '9.1k downloads',
    description: 'Results-driven template highlighting achievements and metrics. Perfect for sales professionals and account managers.',
    tags: ['Results Focus', 'Metrics Highlight', 'Sales Ready', 'Achievement Based'],
    badge: null,
    badgeColor: ''
  },
  {
    id: 8,
    name: 'Creative Portfolio',
    category: 'creative',
    rating: 4.4,
    downloads: '5.6k downloads',
    description: 'Portfolio-style template with visual elements and project showcases. Ideal for designers and creative directors.',
    tags: ['Portfolio Style', 'Visual Elements', 'Project Showcase', 'Creative Focus'],
    badge: null,
    badgeColor: ''
  }
]

const categories = [
  { id: 'all', name: 'All Templates', count: 8 },
  { id: 'professional', name: 'Professional', count: 2 },
  { id: 'modern', name: 'Modern', count: 2 },
  { id: 'corporate', name: 'Corporate', count: 1 },
  { id: 'creative', name: 'Creative', count: 2 },
  { id: 'executive', name: 'Executive', count: 1 }
]

export default function TemplatesSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTemplates = activeCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === activeCategory)

  const handleTemplateClick = (template: Template) => {
    setSelectedTemplate(template)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedTemplate(null)
  }

  return (
    <section id="templates" className="container mx-auto px-12 md:px-16 lg:px-24 xl:px-32 py-16 max-w-8xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 px-4 py-2 rounded-full mb-6 shadow-sm">
          <div className="w-5 h-5 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <span className="text-teal-700 text-sm font-semibold tracking-wide">50+ Professional Templates</span>
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-5 leading-tight tracking-tight">
          Professionally Designed Templates
        </h2>
        
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto font-light">
          Choose from our collection of ATS-friendly, expertly crafted templates,
          designed by industry professionals. Stand out with designs that get you
          noticed and hired.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center space-x-2 ${
              activeCategory === category.id
                ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg transform scale-105'
                : 'bg-white text-gray-600 hover:text-gray-800 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <span>{category.name}</span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              activeCategory === category.id
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 text-gray-500'
            }`}>
              {category.count}
            </span>
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">
            {activeCategory === 'all' ? 'All Templates' : categories.find(c => c.id === activeCategory)?.name} 
            <span className="text-gray-500 font-normal ml-2">({filteredTemplates.length})</span>
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group relative"
            >
              {/* Badge */}
              {template.badge && (
                <div className={`absolute -top-2 -right-2 ${template.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
                  {template.badge}
                </div>
              )}

              {/* Template Preview */}
              <div 
                className="h-48 mb-4 relative overflow-hidden group cursor-pointer"
                onClick={() => handleTemplateClick(template)}
              >
                <TemplatePreview 
                  templateId={template.id} 
                  className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Template Info */}
              <div className="space-y-3">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{template.name}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                      <span className="text-xs text-gray-600 ml-1">{template.rating}</span>
                    </div>
                    <span className="text-xs text-gray-500">• {template.downloads}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {template.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {template.tags.slice(0, 2).map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {template.tags.length > 2 && (
                    <span className="text-xs text-gray-400">+{template.tags.length - 2}</span>
                  )}
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      handleTemplateClick(template)
                    }}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-1 text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>Preview</span>
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-3 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-1 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Use</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Template Modal */}
      <TemplateModal 
        template={selectedTemplate}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  )
}