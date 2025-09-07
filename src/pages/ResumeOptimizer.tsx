import React, { useState, useEffect } from 'react';
import { optimizeResume, getTargetRoles, validateResumeFile, formatFileSize } from '../services/api';
import type { TargetRole, OptimizationResult, ResumeTemplate } from '../services/api';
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
    
    try {
      console.log('🚀 Starting resume optimization...');
      const result = await optimizeResume((uploadedFile as any).file, fileData, selectedRole);
      console.log('📦 Optimization result:', result);
      console.log('📋 Templates received:', result?.data?.templates?.length || 'NONE');
      
      setOptimizationResult(result);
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
  }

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
              <p className="text-gray-600 text-lg mb-8">
                Our AI is analyzing your resume and optimizing it for the {targetRoles.find(r => r.value === selectedRole)?.label} role...
              </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="space-y-4 text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-gray-700">Analyzing current resume structure</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-gray-700">Matching with target role requirements</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-teal-500 rounded-full animate-pulse flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Optimizing keywords and phrases</span>
                </div>
                <div className="flex items-center space-x-3 opacity-50">
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Enhancing format and readability</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && !selectedTemplate && optimizationResult?.data?.templates && (
          <div className="max-w-8xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Resume Template</h2>
              <p className="text-gray-600 text-lg">
                Select from 3 professionally optimized templates for the {targetRoles.find(r => r.value === selectedRole)?.label} role
              </p>
              <div className="text-sm text-gray-500 mt-2">DEBUG: Found {optimizationResult?.data?.templates?.length} templates</div>
            </div>

            {/* Template Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {optimizationResult?.data?.templates?.map((template, i) => (
                <div
                  key={template.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedTemplate(template)}
                >
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {template.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{template.description}</p>

                    {/* Template Preview */}
                    <div className="bg-gray-50 rounded-lg p-0 h-full relative">
                      <div className="text-xs text-gray-500 leading-relaxed h-full">
                        { i === 0 && (<Resume data={template.content} />)}
                        { i === 1 && (<ResumeTemplate2 data={template.content} />)}
                        { i === 2 && (<Resume data={template.content} />)}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50"></div>
                    </div>

                    <button data-id={i} onClick={()=> setActiveTemplate(i)} className="mt-4 w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200">
                      Choose This Template
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Key Changes Summary */}
            {optimizationResult?.data?.improvements && (
              <div className="max-w-4xl mx-auto">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-green-800 font-semibold mb-4">Key Improvements Made:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {optimizationResult.data.improvements.map((improvement, index) => (
                      <div key={index} className="flex items-start">
                        <span className="text-green-600 mr-2 mt-1">✓</span>
                        <span className="text-green-700 text-sm">{improvement}</span>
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
            <h2 className="text-2xl font-bold text-red-600 mb-4">Debug: Templates Not Found</h2>
            <div className="bg-gray-100 p-6 rounded-lg text-left">
              <pre className="text-sm overflow-auto">
                {JSON.stringify(optimizationResult, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {step === 4 && selectedTemplate && (
          <div className="max-width-8xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Optimized Resume</h2>
                <p className="text-gray-600">Template: {selectedTemplate.name}</p>
              </div>
              <button 
                onClick={() => setSelectedTemplate(null)}
                className="text-gray-600 hover:text-gray-800 font-medium"
              >
                ← Choose Different Template
              </button>
            </div>

            <div className="grid grid-cols-12 gap-8 align-center">
              {/* Selected Resume Template */}
              <div className="lg:col-start-2 lg:col-span-7">
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                  <div className="p-6 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">{selectedTemplate.name}</h3>
                    <p className="text-sm text-gray-600">{selectedTemplate.description}</p>
                  </div>
                  <div className="p-6">
                    <div className="bg-white rounded-lg p-6">
                      <div id='resume-content' className="resume-content" />
                        { activeTemplate === 0 && (<Resume data={selectedTemplate.content} />)}
                        { activeTemplate === 1 && (<ResumeTemplate2 data={selectedTemplate.content} />)}
                        { activeTemplate === 2 && (<Resume data={selectedTemplate.content} />)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions & Stats */}
              <div className="space-y-6 col-span-3">
                {/* Download Actions */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Download Resume</h3>
                  <div className="space-y-3">
                    <button onClick={handleDownloadPdf} className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Download PDF</span>
                    </button>
                    <button className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Download Word</span>
                    </button>
                  </div>
                </div>

                      <PDFDownloadLink
                        document={getToBeDownloadedPdfFormat(activeTemplate, selectedTemplate.content)}
                        fileName="resume.pdf"
                        style={{
                          textDecoration: 'none',
                          padding: '10px 20px',
                          color: '#fff',
                          backgroundColor: '#007bff',
                          borderRadius: 4,
                        }}
                      >
                        {({ blob, url, loading }) =>
                          loading ? 'Loading document...' : 'Download Resume'
                        }
                      </PDFDownloadLink>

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