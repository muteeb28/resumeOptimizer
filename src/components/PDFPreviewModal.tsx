import React, { useState, useEffect } from 'react';
import PDFOptimizedResume from './PDFOptimizedResume';
import { pdfUtils } from '../utils/pdfGenerator';

interface PDFPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: any;
  onDownload: () => void;
}

const PDFPreviewModal: React.FC<PDFPreviewModalProps> = ({
  isOpen,
  onClose,
  resumeData,
  onDownload
}) => {
  const [previewMode, setPreviewMode] = useState<'screen' | 'pdf'>('pdf');
  const [debugLogs, setDebugLogs] = useState<string[]>([]);
  const [showDebugLogs, setShowDebugLogs] = useState(false);
  const [elementValidation, setElementValidation] = useState<{
    valid: boolean;
    issues: string[];
  } | null>(null);

  useEffect(() => {
    if (isOpen && resumeData) {
      // Validate the resume element when modal opens
      setTimeout(() => {
        const element = document.getElementById('pdf-preview-resume') as HTMLElement;
        if (element) {
          const validation = pdfUtils.validateElement(element);
          setElementValidation(validation);
          
          // Get debug logs
          const logs = pdfUtils.getDebugLogs();
          setDebugLogs(logs);
        }
      }, 500);
    }
  }, [isOpen, resumeData]);

  const handleTestPDF = async () => {
    try {
      await pdfUtils.testPDF('pdf-preview-resume');
      const logs = pdfUtils.getDebugLogs();
      setDebugLogs(logs);
      alert('Test PDF generated successfully! Check your downloads folder.');
    } catch (error) {
      console.error('Test PDF failed:', error);
      const logs = pdfUtils.getDebugLogs();
      setDebugLogs(logs);
      alert(`Test PDF failed: ${error.message}`);
    }
  };

  const handlePreviewPDF = async () => {
    try {
      const blob = await pdfUtils.previewPDF('pdf-preview-resume');
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
      const logs = pdfUtils.getDebugLogs();
      setDebugLogs(logs);
    } catch (error) {
      console.error('PDF preview failed:', error);
      const logs = pdfUtils.getDebugLogs();
      setDebugLogs(logs);
      alert(`PDF preview failed: ${error.message}`);
    }
  };

  const handlePrintPDF = async () => {
    try {
      await pdfUtils.printPDF('pdf-preview-resume');
      const logs = pdfUtils.getDebugLogs();
      setDebugLogs(logs);
    } catch (error) {
      console.error('Print PDF failed:', error);
      alert(`Print PDF failed: ${error.message}`);
    }
  };

  const downloadDebugLogs = () => {
    const logText = debugLogs.join('\n');
    const blob = new Blob([logText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pdf-debug-logs-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl h-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold">PDF Preview & Debug</h2>
            <div className="flex space-x-2">
              <button
                onClick={() => setPreviewMode('screen')}
                className={`px-3 py-1 text-sm rounded ${
                  previewMode === 'screen' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                }`}
              >
                Screen View
              </button>
              <button
                onClick={() => setPreviewMode('pdf')}
                className={`px-3 py-1 text-sm rounded ${
                  previewMode === 'pdf' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                }`}
              >
                PDF View
              </button>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="flex h-full">
          {/* Main Preview Area */}
          <div className="flex-1 overflow-auto bg-gray-100 p-4">
            <div className="flex justify-center">
              <div 
                className="bg-white shadow-lg"
                style={{
                  transform: previewMode === 'pdf' ? 'scale(0.8)' : 'scale(1)',
                  transformOrigin: 'top center',
                  transition: 'transform 0.3s ease'
                }}
              >
                <PDFOptimizedResume 
                  data={resumeData} 
                  className={previewMode === 'pdf' ? 'pdf-preview-mode' : ''}
                />
                {/* Hidden PDF-optimized version for generation */}
                <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
                  <PDFOptimizedResume 
                    data={resumeData} 
                    className="pdf-resume-container"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Debug Panel */}
          <div className="w-80 bg-gray-50 border-l border-gray-300 flex flex-col">
            <div className="p-4 border-b border-gray-300">
              <h3 className="font-semibold text-gray-800 mb-3">PDF Debug Tools</h3>
              
              {/* Element Validation Status */}
              {elementValidation && (
                <div className={`mb-3 p-2 rounded text-sm ${
                  elementValidation.valid 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  <div className="font-medium">
                    Element Status: {elementValidation.valid ? '✅ Valid' : '❌ Invalid'}
                  </div>
                  {!elementValidation.valid && (
                    <div className="mt-1 text-xs">
                      Issues: {elementValidation.issues.join(', ')}
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={handleTestPDF}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium"
                >
                  🧪 Test PDF (Debug)
                </button>
                
                <button
                  onClick={handlePreviewPDF}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-medium"
                >
                  👁️ Open PDF Preview
                </button>
                
                <button
                  onClick={handlePrintPDF}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded text-sm font-medium"
                >
                  🖨️ Print PDF
                </button>
                
                <button
                  onClick={onDownload}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 rounded text-sm font-medium"
                >
                  📥 Download PDF
                </button>
              </div>
            </div>

            {/* Debug Logs Section */}
            <div className="flex-1 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-300">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-800">Debug Logs</h4>
                  <button
                    onClick={() => setShowDebugLogs(!showDebugLogs)}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    {showDebugLogs ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
              
              {showDebugLogs && (
                <div className="flex-1 overflow-auto p-4">
                  <div className="bg-gray-900 text-green-400 p-3 rounded text-xs font-mono max-h-64 overflow-auto">
                    {debugLogs.length > 0 ? (
                      debugLogs.map((log, index) => (
                        <div key={index} className="mb-1">
                          {log}
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-500">No debug logs yet. Run a test to see logs.</div>
                    )}
                  </div>
                  
                  {debugLogs.length > 0 && (
                    <button
                      onClick={downloadDebugLogs}
                      className="mt-2 text-xs text-blue-600 hover:text-blue-800"
                    >
                      📥 Download Logs
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Info Panel */}
            <div className="p-4 border-t border-gray-300 bg-blue-50">
              <h4 className="font-medium text-gray-800 mb-2">How to Use:</h4>
              <div className="text-xs text-gray-600 space-y-1">
                <div>• Switch between Screen/PDF view to see differences</div>
                <div>• Use Test PDF to check basic generation</div>
                <div>• Open PDF Preview to see exact output</div>
                <div>• Print PDF offers browser fallback</div>
                <div>• Check debug logs for troubleshooting</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden optimized resume for PDF generation */}
      <div id="pdf-preview-resume" style={{ 
        position: 'absolute', 
        left: '-9999px', 
        top: '-9999px',
        width: '816px', // 8.5 inches at 96 DPI
        background: 'white'
      }}>
        <PDFOptimizedResume data={resumeData} />
      </div>
    </div>
  );
};

export default PDFPreviewModal;