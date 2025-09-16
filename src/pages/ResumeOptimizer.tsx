import React, { useState, useEffect } from 'react';
import { optimizeResume, optimizeResumeWithProgress, getTargetRoles, validateResumeFile, formatFileSize } from '../services/api';
import type { TargetRole, OptimizationResult, ResumeTemplate, ProgressUpdate } from '../services/api';
import html2pdf from 'html2pdf.js';
import Resume from '../components/Resume';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ResumePDF, {ResumePDFTemplate2} from '../components/ResumePDF';
import ResumeTemplate2 from '../components/ResumeTemplate2';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.js`;

export async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let text = '';
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const pageText = content.items.map(item => (item as any).str).join(' ');
    text += pageText + '\n';
  }
  return text;
}

// Mock data for testing template rendering
function getMockResumeData() {
  const mockData = {
    name: "Gopal T",
    contact: {
      email: "gopalkotimani19@gmail.com",
      phone: "9901165579",
      location: "Banashankari 3rd stage, Bengaluru, India",
      linkedin: "linkedin.com/in/gopal-t-4a37731b3",
      github: "github.com/GopalKotimani",
      website: "hotstar-gpt-bi66.vercel.app"
    },
    summary: "Frontend-focused Software Engineer with 3+ years of experience building fast, user-friendly web applications. Skilled in ReactJS, JavaScript, Tailwind CSS, HTML, CSS, jQuery, and PHP. Strong in problem-solving with a solid understanding of Data Structures and Algorithms.",
    skills: ["ReactJS", "JavaScript", "TailwindCSS", "Redux", "jQuery", "HTML", "CSS", "PHP", "Problem Solving", "Docker", "Bootstrap", "MongoDB", "GitHub"],
    experience: [
      {
        company: "Nuvepro Technologies Pvt Ltd",
        dates: "08/2022 - Present",
        title: "Software Engineer",
        location: "Bengaluru",
        description: [
          "Contributed to the design and development of a responsive admin dashboard using ReactJS, Redux, and Tailwind CSS as part of the frontend team",
          "Developed and enhanced 15+ CloudLabs pages using ReactJS and TailwindCSS, improving load time and visual consistency",
          "Worked on Moodle-based learning platforms, adding new features and maintaining existing code using PHP and jQuery"
        ]
      },
      {
        company: "Telio",
        dates: "02/2022 - 08/2022",
        title: "Software Engineer - Intern",
        location: "Bengaluru",
        description: [
          "Built a full-stack CRUD app with authentication using the MERN stack",
          "Created reusable form components with search, pagination, and filtering using ReactJS and Redux",
          "Improved UI performance and integrated RESTful APIs for seamless frontend-backend communication"
        ]
      }
    ],
    education: [
      {
        university: "PES University",
        degree: "B.Tech in Computer Science and Engineering",
        year: "09/2019 - 06/2022",
        location: "Bengaluru"
      }
    ],
    projects: [
      {
        name: "Hotstar-GPT Clone",
        description: "Built a Hotstar-inspired movie streaming platform with real-time movie data using the TMDB API",
        technologies: ["ReactJS", "TailwindCSS", "Firebase", "Redux", "OpenAI API"]
      },
      {
        name: "My Dev Space - Portfolio",
        description: "Designed and developed a personal portfolio website to showcase projects, skills, and contact information",
        technologies: ["ReactJS", "TailwindCSS", "Vercel"]
      }
    ],
    certifications: ["Namaste React (10/2024 - 02/2025)", "AWS Cloud Practitioner (08/2025 - Present)"]
  };

  console.log('🧪 [getMockResumeData] Generated mock data:', {
    hasCertifications: !!mockData.certifications,
    certificationsType: typeof mockData.certifications,
    certificationsIsArray: Array.isArray(mockData.certifications),
    certificationsLength: mockData.certifications?.length,
    certificationsData: mockData.certifications
  });

  return mockData;
}

const getToBeDownloadedPdfFormat = (state: number, data: any) : any => {
  if (state === 0) return <ResumePDF data={data} />
  if (state === 1) return <ResumePDFTemplate2 data={data} />
  if (state === 2) return <ResumePDF data={data} />
}

interface UploadedFile {
  file: File;
  name: string;
  size: string;
  type: string;
}

export default function ResumeOptimizer() {
  const [step, setStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [selectedRole, setSelectedRole] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);
  const [targetRoles, setTargetRoles] = useState<TargetRole[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<number>(0);
  const [fileData, setFileData] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [progressUpdates, setProgressUpdates] = useState<ProgressUpdate[]>([]);
  const [currentProgress, setCurrentProgress] = useState<ProgressUpdate | null>(null);
  const [useStreaming, setUseStreaming] = useState(true);

  // Load target roles on component mount
  useEffect(() => {
    const loadTargetRoles = async () => {
      try {
        const roles = await getTargetRoles();
        setTargetRoles(roles);
      } catch (error) {
        console.error('Failed to load target roles:', error);
        // Fallback roles are handled in the API service
      }
    };
    loadTargetRoles();
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    const data = await extractTextFromPDF(file as File);
    console.log(data);
    setFileData(data);

    if (file) {
      setUploadError(null);
      
      // Validate file
      const validation = validateResumeFile(file);
      if (!validation.valid) {
        setUploadError(validation.error || 'Invalid file');
        return;
      }

      setUploadedFile({
        file,
        name: file.name,
        size: formatFileSize(file.size),
        type: file.type
      });
      setStep(2);
    }
  };

  const handleOptimize = async () => {
    if (!fileData || !selectedRole) return;

    setIsOptimizing(true);
    setStep(3);
    setError(null);
    setProgressUpdates([]);
    setCurrentProgress(null);

    // Progress callback function
    const onProgress = (update: ProgressUpdate) => {
      console.log('📊 Progress update:', update);
      setCurrentProgress(update);
      setProgressUpdates(prev => [...prev, update]);
    };

    try {
      console.log('🚀 Starting resume optimization...');

      const result = useStreaming
        ? await optimizeResumeWithProgress((uploadedFile as any).file, fileData, selectedRole, onProgress)
        : await optimizeResume((uploadedFile as any).file, fileData, selectedRole);

      console.log('📦 Optimization result:', result);
      console.log('📋 Templates received:', result?.data?.templates?.length || 'NONE');

      // Log template keys to confirm seniorModern exists
      if (result?.data?.templates) {
        const templateKeys = result.data.templates.map(t => t.style || t.name);
        console.log('🔑 Template keys received:', templateKeys);
        const seniorModernExists = result.data.templates.some(t =>
          t.style === 'senior-modern' || (t.name && t.name.includes('Senior Modern'))
        );
        console.log('🎯 Senior Modern template exists:', seniorModernExists);
      }

      setOptimizationResult(result);
      console.log('🔍 Full API Response:', JSON.stringify(result, null, 2));
      console.log('🔍 Templates received:', result?.data?.templates?.length);
      if (result?.data?.templates) {
        result.data.templates.forEach((template, i) => {
          console.log(`🔍 Template ${i + 1} (${template.name}):`, JSON.stringify(template.content, null, 2));
          // Specific certification debugging
          console.log(`🎓 Template ${i + 1} Certifications:`, {
            exists: !!template.content.certifications,
            type: typeof template.content.certifications,
            isArray: Array.isArray(template.content.certifications),
            length: template.content.certifications?.length,
            data: template.content.certifications
          });
        });
      }
      setStep(4);
      console.log('✅ Resume optimization completed');

    } catch (error: any) {
      console.error('❌ Optimization failed:', error);
      setError(error.message || 'Failed to optimize resume. Please try again.');
      setStep(2); // Go back to role selection step
    } finally {
      setIsOptimizing(false);
    }
  };

  const resetProcess = () => {
    setStep(1);
    setUploadedFile(null);
    setSelectedRole('');
    setOptimizationResult(null);
    setIsOptimizing(false);
    setError(null);
    setUploadError(null);
  };

  // Function to download the resume as a PDF
  // const handleDownloadPdf = () => {
  //   const doc = new jsPDF();

  //   // Convert the rendered HTML content to a PDF using `html()` method
  //   doc.html((document as any).querySelector('.resume-content'), {
  //     callback: function (doc) {
  //       // Save the PDF with the name of the resume
  //       doc.save(`${'testing'}-resume.pdf`);
  //     },
  //     margin: [20, 20, 20, 20], // Adjust margins if needed
  //     x: 10,  // Horizontal offset
  //     y: 10,  // Vertical offset
  //     html2canvas: {
  //       scale: 0.3, // Higher scale = better quality (for high-res content)
  //     },
  //   });
  // };

  const handlePaymentClick = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = async (paymentData: any) => {
    setPaymentProcessing(true);
    
    // Mock payment processing - replace with actual payment gateway
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentComplete(true);
      setShowPaymentModal(false);
      
      // Trigger PDF download after successful payment
      handleDownloadPdf();
    }, 2000);
  };

  const handleDownloadPdf = () => {
    if (!selectedTemplate) return;

    const element = document.getElementById('resume-content');
    console.log('optimized parsed content: ', JSON.parse(selectedTemplate.content));
    const opt = {
      margin:       0.5,
      fileName: `${'optimized-resume'}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element!).save();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Resume Optimizer</h1>
          </div>
          <button 
            onClick={resetProcess}
            className="text-gray-600 hover:text-gray-800 font-medium"
          >
            Start Over
          </button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Step {step} of 4</span>
            <span className="text-sm text-gray-500">{Math.round((step / 4) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-teal-500 to-cyan-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 max-w-8xl">
        {step === 1 && (
          <div className="text-center">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Resume</h2>
              <p className="text-gray-600 text-lg">
                Upload your current resume in PDF or Word format to get started
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-teal-500 transition-all duration-300">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg className="w-12 h-12 mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" />
                  </svg>
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PDF, DOC or DOCX (MAX. 10MB)</p>
                </div>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                />
              </label>
              
              {/* Upload Error Display */}
              {uploadError && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-red-700 font-medium">{uploadError}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Select Target Role</h2>
              <p className="text-gray-600 text-lg">
                Choose the role you're targeting to optimize your resume accordingly
              </p>
            </div>

            {/* File Info */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{uploadedFile?.name}</h3>
                  <p className="text-sm text-gray-500">{uploadedFile?.size}</p>
                </div>
                <div className="ml-auto">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    Uploaded
                  </span>
                </div>
              </div>
            </div>

            {/* Role Selection */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Role *
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-gray-900"
              >
                <option value="">Select a target role...</option>
                {targetRoles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="text-red-800 font-semibold mb-1">Optimization Failed</h4>
                    <p className="text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <button
                onClick={handleOptimize}
                disabled={!selectedRole || isOptimizing}
                className="group relative overflow-hidden bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 hover:from-teal-600 hover:via-cyan-600 hover:to-blue-600 disabled:from-gray-400 disabled:via-gray-400 disabled:to-gray-400 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center space-x-3 shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 disabled:hover:scale-100 transition-all duration-300 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>{isOptimizing ? 'Optimizing...' : 'Optimize My Resume'}</span>
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center max-w-2xl mx-auto">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 relative">
                <div className="w-24 h-24 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Optimizing Your Resume</h2>
              <p className="text-gray-600 text-lg mb-4">
                Our AI is analyzing your resume and optimizing it for the {targetRoles.find(r => r.value === selectedRole)?.label} role...
              </p>

              {/* Current Progress Message */}
              {currentProgress && (
                <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-800 font-medium">{currentProgress.message}</p>
                  {currentProgress.data?.payloadReduction && (
                    <p className="text-blue-600 text-sm mt-1">
                      Payload optimized by {currentProgress.data.payloadReduction}%
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="space-y-4 text-left">
                {/* Dynamic Progress Steps */}
                {progressUpdates.length > 0 ? (
                  progressUpdates.map((update, index) => {
                    const isCompleted = index < progressUpdates.length - 1 || update.step === 'completed';
                    const isCurrent = index === progressUpdates.length - 1 && update.step !== 'completed';
                    const isFallback = update.step.includes('fallback');

                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          isFallback ? 'bg-yellow-500' :
                          isCompleted ? 'bg-green-500' :
                          isCurrent ? 'bg-teal-500 animate-pulse' :
                          'border-2 border-gray-300'
                        }`}>
                          {isCompleted ? (
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                            </svg>
                          ) : isCurrent ? (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          ) : isFallback ? (
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                            </svg>
                          ) : null}
                        </div>
                        <span className={`${
                          isFallback ? 'text-yellow-700' :
                          isCompleted ? 'text-gray-700' :
                          isCurrent ? 'text-teal-700 font-medium' :
                          'text-gray-500'
                        }`}>
                          {update.message}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  /* Fallback static steps if no progress updates */
                  <>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <span className="text-gray-700">Analyzing current resume structure</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-teal-500 rounded-full animate-pulse flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="text-gray-700">Processing with AI optimizer...</span>
                    </div>
                    <div className="flex items-center space-x-3 opacity-50">
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                      <span className="text-gray-500">Generating optimized templates</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Toggle for streaming vs non-streaming */}
            <div className="mt-6 flex items-center justify-center space-x-2">
              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={useStreaming}
                  onChange={(e) => setUseStreaming(e.target.checked)}
                  className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                />
                <span>Real-time progress updates</span>
              </label>
            </div>
          </div>
        )}

        {step === 4 && !selectedTemplate && optimizationResult?.data?.templates && (
          <div className="max-w-8xl mx-auto">
            <div className="text-center mb-8">
              {/* Status Indicator */}
              {optimizationResult?.data?.optimizationStatus === 'success' ? (
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : optimizationResult?.data?.optimizationStatus === 'fallback' ? (
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              ) : (
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              )}
              
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {optimizationResult?.data?.optimizationStatus === 'success' 
                  ? 'AI-Optimized Resume Templates' 
                  : optimizationResult?.data?.optimizationStatus === 'fallback'
                  ? 'Basic Resume Templates'
                  : 'Choose Your Resume Template'
                }
              </h2>
              
              {optimizationResult?.data?.optimizationStatus === 'success' ? (
                <p className="text-green-700 text-lg font-medium mb-2">
                  ✨ Your resume has been successfully optimized by AI for the {targetRoles.find(r => r.value === selectedRole)?.label} role
                </p>
              ) : optimizationResult?.data?.optimizationStatus === 'fallback' ? (
                <p className="text-orange-700 text-lg font-medium mb-2">
                  ⚠️ AI optimization encountered issues - showing basic templates
                </p>
              ) : null}
              
              <p className="text-gray-600">
                Select from {optimizationResult?.data?.templates?.length || 2} professionally formatted templates
              </p>
            </div>

            {/* Template Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 max-w-6xl mx-auto">
              {optimizationResult?.data?.templates?.map((template, i) => (
                <div
                  key={template.id}
                  className="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedTemplate(template)}
                >
                  <div className="p-6">
                    <div className="text-center mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900">
                          {template.name}
                        </h3>
                        {/* Optimization Status Badge */}
                        {(template.source === 'gemini' && template.isOptimized) ? (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                            ✨ AI Optimized
                          </span>
                        ) : template.source === 'fallback' || template.name?.includes('Fallback') ? (
                          <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-medium">
                            ⚠️ Basic Template
                          </span>
                        ) : (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                            📝 Standard
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{template.description}</p>
                    </div>

                    {/* Template Preview */}
                    <div
                      className="relative bg-white rounded-lg border border-gray-200 overflow-hidden"
                      style={{
                        height: '600px',
                        maxHeight: '600px'
                      }}
                    >
                      <div
                        className="w-full h-full overflow-hidden"
                        style={{
                          height: '100%'
                        }}
                      >
                        {/* Render templates based on their style, not index */}
                        {(template.style === 'senior-modern' || (template.name && template.name.includes('Senior Modern'))) && (
                          <div style={{ transform: 'scale(0.6)', transformOrigin: 'top left', width: '166%' }}>
                            {(() => {
                              console.log(`🎯 [Senior Modern Preview] Template ${i} data:`, {
                                hasContent: !!template.content,
                                contentKeys: template.content ? Object.keys(template.content) : 'NO CONTENT',
                                hasCertifications: !!template.content?.certifications,
                                certificationsData: template.content?.certifications,
                                usingFallback: !template.content
                              });
                              return null;
                            })()}
                            <ResumeTemplate2 data={{...template.content || getMockResumeData(), style: template.style, templateName: template.name}} />
                          </div>
                        )}
                        {(template.style === 'concise-classic' || (template.name && template.name.includes('Concise Classic'))) && (
                          <div style={{ transform: 'scale(0.6)', transformOrigin: 'top left', width: '166%' }}>
                            {(() => {
                              console.log(`🎯 [Concise Classic Preview] Template ${i} data:`, {
                                hasContent: !!template.content,
                                contentKeys: template.content ? Object.keys(template.content) : 'NO CONTENT',
                                hasCertifications: !!template.content?.certifications,
                                certificationsData: template.content?.certifications,
                                usingFallback: !template.content
                              });
                              return null;
                            })()}
                            <ResumeTemplate2 data={{...template.content || getMockResumeData(), style: template.style, templateName: template.name}} />
                          </div>
                        )}
                        {/* Fallback for any other template styles */}
                        {!(template.style === 'senior-modern' || template.name?.includes('Senior Modern')) && 
                         !(template.style === 'concise-classic' || template.name?.includes('Concise Classic')) && (
                          <div style={{ transform: 'scale(0.6)', transformOrigin: 'top left', width: '166%' }}>
                            <Resume data={template.content || getMockResumeData()} previewMode={true} />
                          </div>
                        )}
                      </div>
                      
                      {/* Multi-page indicator */}
                      {template.content?.formatType === 'multi_page' && (
                        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow-sm z-10">
                          3 Pages
                        </div>
                      )}

                      {/* Fade out indicator at bottom */}
                      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none z-10"></div>
                    </div>

                    <button 
                      data-id={i} 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTemplate(i);
                        setSelectedTemplate(template);
                      }} 
                      className="mt-6 w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform group-hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      Choose This Template
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Optimization Stats */}
            {optimizationResult?.data?.stats && (
              <div className="max-w-4xl mx-auto mb-8">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="font-semibold mb-4 text-gray-800">📊 Optimization Performance</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{optimizationResult.data.stats.atsScore}/100</div>
                      <div className="text-sm text-blue-800">ATS Score</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{optimizationResult.data.stats.matchScore}/100</div>
                      <div className="text-sm text-green-800">Match Score</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">+{optimizationResult.data.stats.keywordsAdded}</div>
                      <div className="text-sm text-purple-800">Keywords Added</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">{optimizationResult.data.stats.improvementsMade}</div>
                      <div className="text-sm text-orange-800">Improvements</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Key Changes Summary */}
            {optimizationResult?.data?.improvements && (
              <div className="max-w-4xl mx-auto">
                <div className={`border rounded-lg p-6 ${
                  optimizationResult?.data?.optimizationStatus === 'success' 
                    ? 'bg-green-50 border-green-200' 
                    : optimizationResult?.data?.optimizationStatus === 'fallback'
                    ? 'bg-orange-50 border-orange-200'
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <h3 className={`font-semibold mb-4 ${
                    optimizationResult?.data?.optimizationStatus === 'success' 
                      ? 'text-green-800' 
                      : optimizationResult?.data?.optimizationStatus === 'fallback'
                      ? 'text-orange-800'
                      : 'text-blue-800'
                  }`}>
                    {optimizationResult?.data?.optimizationStatus === 'success' 
                      ? '✨ AI Optimization Results:' 
                      : optimizationResult?.data?.optimizationStatus === 'fallback'
                      ? '⚠️ Basic Template Information:'
                      : 'Key Improvements Made:'
                    }
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {optimizationResult.data.improvements.map((improvement, index) => (
                      <div key={index} className="flex items-start">
                        <span className={`mr-2 mt-1 ${
                          optimizationResult?.data?.optimizationStatus === 'success' 
                            ? 'text-green-600' 
                            : optimizationResult?.data?.optimizationStatus === 'fallback'
                            ? 'text-orange-600'
                            : 'text-blue-600'
                        }`}>
                          {improvement.startsWith('⚠️') ? '⚠️' : improvement.startsWith('✅') ? '✅' : '✓'}
                        </span>
                        <span className={`text-sm ${
                          optimizationResult?.data?.optimizationStatus === 'success' 
                            ? 'text-green-700' 
                            : optimizationResult?.data?.optimizationStatus === 'fallback'
                            ? 'text-orange-700'
                            : 'text-blue-700'
                        }`}>
                          {improvement.replace(/^(⚠️|✅|✓)\s*/, '')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 4 && !selectedTemplate && !optimizationResult?.data?.templates && (
          <div className="max-w-8xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Templates Not Available</h2>
            <p className="text-gray-600 mb-4">There was an issue loading your resume templates. Please try again.</p>
            <button
              onClick={resetProcess}
              className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Start Over
            </button>
            {/* Debug info - only in development */}
            {(import.meta.env?.DEV || process.env.NODE_ENV === 'development') && (
              <div className="bg-gray-100 p-6 rounded-lg text-left mt-4">
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(optimizationResult, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}

        {step === 4 && selectedTemplate && (
          <div className="max-width-8xl mx-auto">
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">📄 Resume Preview</h2>
                  <p className="text-gray-700 mb-1">
                    <span className="font-semibold">Template:</span> {selectedTemplate.name}
                  </p>
                  <p className="text-sm text-teal-700 bg-teal-100 inline-block px-3 py-1 rounded-full">
                    ✨ This is exactly how your downloaded PDF will look
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="bg-white text-gray-700 hover:text-gray-900 font-medium border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg transition-colors"
                >
                  ← Choose Different Template
                </button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-8 align-center">
              {/* Selected Resume Template */}
              <div className="lg:col-start-2 lg:col-span-7">
                <div className="bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b border-gray-200">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900">{selectedTemplate.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{selectedTemplate.description}</p>
                      <div className="flex items-center justify-center mt-2 text-xs text-gray-500">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        PDF Preview - A4 Format
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex justify-center">
                    <div className="bg-white rounded-lg p-6 w-full max-w-3xl mx-auto">
                      <div id='resume-content' className="resume-content max-w-2xl mx-auto" style={{ overflowY: 'visible', maxHeight: 'none', height: 'auto' }}>
                        {/* Render based on template style/name, not activeTemplate index */}
                        {(selectedTemplate.style === 'senior-modern' || (selectedTemplate.name && selectedTemplate.name.includes('Senior Modern'))) && (
                          <ResumeTemplate2 data={{...selectedTemplate.content, style: selectedTemplate.style, templateName: selectedTemplate.name}} />
                        )}
                        {(selectedTemplate.style === 'concise-classic' || (selectedTemplate.name && selectedTemplate.name.includes('Concise Classic'))) && (
                          <ResumeTemplate2 data={{...selectedTemplate.content, style: selectedTemplate.style, templateName: selectedTemplate.name}} />
                        )}
                        {(selectedTemplate.style === 'professional-standard' || (selectedTemplate.name && selectedTemplate.name.includes('Professional Standard'))) && (
                          <ResumeTemplate2 data={{...selectedTemplate.content, style: selectedTemplate.style, templateName: selectedTemplate.name}} />
                        )}
                        {/* Fallback for unknown styles - log error instead of silent fallback */}
                        {!(
                          (selectedTemplate.style === 'senior-modern' || (selectedTemplate.name && selectedTemplate.name.includes('Senior Modern'))) ||
                          (selectedTemplate.style === 'concise-classic' || (selectedTemplate.name && selectedTemplate.name.includes('Concise Classic'))) ||
                          (selectedTemplate.style === 'professional-standard' || (selectedTemplate.name && selectedTemplate.name.includes('Professional Standard')))
                        ) && (
                          <div className="p-4 bg-red-50 border border-red-200 rounded">
                            <p className="text-red-800">Unknown template style: {selectedTemplate.style || selectedTemplate.name}</p>
                            <pre className="text-xs mt-2 text-red-600">{JSON.stringify(selectedTemplate, null, 2)}</pre>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions & Stats */}
              <div className="space-y-6 col-span-3">
                {/* Download Actions */}
                <div className="bg-gradient-to-br from-teal-50 to-blue-50 border border-teal-200 rounded-xl shadow-lg p-6">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Ready to Download?</h3>
                    <p className="text-sm text-gray-600">Get your professionally optimized resume</p>
                  </div>
                  <div className="space-y-3">
                    {paymentComplete ? (
                      <button onClick={handleDownloadPdf} className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Download PDF</span>
                      </button>
                    ) : (
                      <button onClick={handlePaymentClick} className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11a9 9 0 11-18 0 9 9 0 0118 0zm-9 8a1 1 0 100-2 1 1 0 000 2z" />
                        </svg>
                        <span>Pay ₹199 & Download PDF</span>
                      </button>
                    )}
                    <button className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200 opacity-50 cursor-not-allowed" disabled>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Word Format (Coming Soon)</span>
                    </button>
                  </div>
                </div>

                {/* Optimization Stats */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimization Results</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">ATS Score</span>
                      <span className="font-semibold text-green-600">
                        {optimizationResult?.data?.stats?.atsScore || 0}/100
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Keywords Added</span>
                      <span className="font-semibold text-blue-600">
                        {optimizationResult?.data?.stats?.keywordsAdded || 0}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Improvements Made</span>
                      <span className="font-semibold text-purple-600">
                        {optimizationResult?.data?.stats?.improvementsMade || 0}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Match Score</span>
                      <span className="font-semibold text-teal-600">
                        {optimizationResult?.data?.stats?.matchScore || 0}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Next Steps */}
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg border border-teal-200 p-6">
                  <h3 className="text-lg font-semibold text-teal-900 mb-4">Next Steps</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                        <span className="text-white text-xs font-bold">1</span>
                      </div>
                      <span className="text-teal-800">Download your optimized resume</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                        <span className="text-white text-xs font-bold">2</span>
                      </div>
                      <span className="text-teal-800">Apply to relevant job postings</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                        <span className="text-white text-xs font-bold">3</span>
                      </div>
                      <span className="text-teal-800">Track your application success</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Complete Payment</h2>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Payment Message */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Pay ₹199 to download your AI-optimized resume</h3>
                <p className="text-gray-600">Get your professionally optimized resume in PDF format with ATS-friendly formatting.</p>
              </div>

              {/* Payment Form */}
              <form onSubmit={(e) => { e.preventDefault(); handlePaymentSubmit({}); }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="123"
                      maxLength={4}
                    />
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="bg-gray-50 rounded-lg p-4 mt-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Resume Download</span>
                    <span className="font-semibold">₹199</span>
                  </div>
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-lg text-blue-600">₹199</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={paymentProcessing}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2 mt-6"
                >
                  {paymentProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span>Pay ₹199 Securely</span>
                    </>
                  )}
                </button>
              </form>

              {/* Security Notice */}
              <div className="mt-4 text-center text-xs text-gray-500">
                <p>🔒 Your payment is secured with 256-bit SSL encryption</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// const downloadPDF = (resumeData: any) => {
//   const doc = new jsPDF();
//   console.log('this is a resume data: ', resumeData);
//   // Title (Name & Contact Info)
//   doc.setFontSize(20);
//   doc.text(resumeData.name, 20, 20);
//   doc.setFontSize(12);
//   doc.text(`${resumeData.email} | ${resumeData.phone} | ${resumeData.location}`, 20, 30);
  
//   // Professional Summary Section
//   doc.setFontSize(14);
//   doc.text('Summary', 20, 40);
//   doc.setFontSize(12);
//   doc.text(resumeData.summary, 20, 50);
//   doc.setLineWidth(0.5);
//   doc.line(20, 60, 190, 60); // Horizontal line below the section
  
//   // Experience Section
//   doc.setFontSize(14);
//   doc.text('Experience', 20, 70);
//   doc.setFontSize(12);
  
//   resumeData.experience.forEach((job: any, index: any) => {
//     doc.text(`${job.position} at ${job.company} (${job.duration})`, 20, 80 + index * 20);
//     job.responsibilities.forEach((responsibility: any, idx: any) => {
//       doc.text(`- ${responsibility}`, 20, 90 + idx * 10 + index * 20);
//     });
//   });
//   doc.setLineWidth(0.5);
//   doc.line(20, 100 + resumeData.experience.length * 20, 190, 100 + resumeData.experience.length * 20); // Horizontal line
  
//   // Education Section
//   doc.setFontSize(14);
//   doc.text('Education', 20, 110 + resumeData.experience.length * 20);
//   doc.setFontSize(12);
  
//   resumeData.education.forEach((edu: any, index: any) => {
//     doc.text(`${edu.degree} in ${edu.field} from ${edu.institution} (${edu.year})`, 20, 120 + index * 10 + resumeData.experience.length * 20);
//   });
//   doc.setLineWidth(0.5);
//   doc.line(20, 130 + resumeData.education.length * 10 + resumeData.experience.length * 20, 190, 130 + resumeData.education.length * 10 + resumeData.experience.length * 20); // Horizontal line
  
//   // Skills Section
//   doc.setFontSize(14);
//   doc.text('Skills', 20, 140 + resumeData.education.length * 10 + resumeData.experience.length * 20);
//   doc.setFontSize(12);
//   const skillsText = resumeData.skills.join(', ');
//   doc.text(skillsText, 20, 150 + resumeData.education.length * 10 + resumeData.experience.length * 20);
//   doc.setLineWidth(0.5);
//   doc.line(20, 160 + resumeData.education.length * 10 + resumeData.experience.length * 20, 190, 160 + resumeData.education.length * 10 + resumeData.experience.length * 20); // Horizontal line
  
//   // Save the PDF
//   doc.save(`${resumeData.name}-resume.pdf`);
// };