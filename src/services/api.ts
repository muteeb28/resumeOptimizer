const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3007/api';

// Debug logging for API configuration
console.log('🔧 API Configuration:');
console.log('  VITE_API_URL from env:', import.meta.env.VITE_API_URL);
console.log('  Final API_BASE_URL:', API_BASE_URL);

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  style: string;
}

export interface OptimizationResult {
  success: boolean;
  data?: {
    originalText: string;
    templates: ResumeTemplate[];
    improvements: string[];
    stats: {
      atsScore: number;
      keywordsAdded: number;
      improvementsMade: number;
      matchScore: number;
    };
    keyChanges: string;
    targetRole: string;
  };
  error?: string;
  details?: string;
}

export interface TargetRole {
  value: string;
  label: string;
}

export interface ApiError extends Error {
  status?: number;
  details?: string;
}

/**
 * Progress update interface for streaming optimization
 */
export interface ProgressUpdate {
  step: string;
  message: string;
  timestamp: string;
  data?: any;
}

/**
 * Optimize resume with streaming progress updates using Server-Sent Events
 */
export async function optimizeResumeWithProgress(
  file: File,
  fileData: string,
  targetRole: string,
  onProgress: (update: ProgressUpdate) => void,
  originalPageCount?: number
): Promise<OptimizationResult> {
  try {
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('targetRole', targetRole);
    formData.append('fileData', fileData);
    if (originalPageCount) {
      formData.append('originalPageCount', originalPageCount.toString());
      console.log(`📄 [API] Sending original page count: ${originalPageCount}`);
    }

    console.log(`🚀 Starting streaming optimization for role: ${targetRole}`);
    console.log(`📁 File: ${file.name}, Size: ${(file.size / 1024 / 1024).toFixed(2)}MB`);

    const response = await fetch(`${API_BASE_URL}/optimize-resume-stream`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    if (!response.body) {
      throw new Error('Response body is null');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let finalResult: OptimizationResult | null = null;

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep the last potentially incomplete line

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              onProgress(data);

              // Check if this is the final result
              if (data.step === 'completed' && data.data) {
                finalResult = {
                  success: true,
                  data: data.data
                };
              } else if (data.step === 'error') {
                throw new Error(data.message);
              }
            } catch (parseError) {
              console.warn('Failed to parse SSE data:', line);
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }

    if (!finalResult) {
      throw new Error('No final result received from streaming optimization');
    }

    console.log('✅ Streaming resume optimization completed successfully');
    return finalResult;

  } catch (error) {
    console.error('❌ Streaming resume optimization error:', error);

    if (error instanceof TypeError && error.message.includes('fetch')) {
      const apiError = new Error('Unable to connect to the optimization service. Please ensure the server is running.') as ApiError;
      apiError.details = 'Connection failed';
      throw apiError;
    }

    throw error;
  }
}

/**
 * Optimize resume using the backend API (legacy, non-streaming)
 */
export async function optimizeResume(file: File, fileData: string, targetRole: string, originalPageCount?: number): Promise<OptimizationResult> {
  try {
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('targetRole', targetRole);
    formData.append('fileData', fileData);
    if (originalPageCount) {
      formData.append('originalPageCount', originalPageCount.toString());
    }

    console.log(`🚀 Sending optimization request for role: ${targetRole}`);
    console.log(`📁 File: ${file.name}, Size: ${(file.size / 1024 / 1024).toFixed(2)}MB`);
    console.log('this is file data', fileData);
    const response = await fetch(`${API_BASE_URL}/optimize-resume`, {
      method: 'POST',
      body: formData,
    });

    const result: OptimizationResult = await response.json();

    if (!response.ok) {
      const error = new Error(result.error || 'Failed to optimize resume') as ApiError;
      error.status = response.status;
      error.details = result.details;
      throw error;
    }

    if (!result.success) {
      const error = new Error(result.error || 'Optimization failed') as ApiError;
      error.details = result.details;
      throw error;
    }

    console.log('✅ Resume optimization completed successfully');
    return result;

  } catch (error) {
    console.error('❌ Resume optimization error:', error);
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      const apiError = new Error('Unable to connect to the optimization service. Please ensure the server is running.') as ApiError;
      apiError.details = 'Connection failed';
      throw apiError;
    }
    
    throw error;
  }
}

/**
 * Get available target roles
 */
export async function getTargetRoles(): Promise<TargetRole[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/target-roles`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to fetch target roles');
    }

    return result.data;

  } catch (error) {
    console.error('Failed to fetch target roles:', error);
    
    // Return default roles as fallback
    return [
      { value: 'software-engineer', label: 'Software Engineer' },
      { value: 'data-scientist', label: 'Data Scientist' },
      { value: 'product-manager', label: 'Product Manager' },
      { value: 'program-manager', label: 'Program Manager' },
      { value: 'marketing-manager', label: 'Marketing Manager' },
      { value: 'sales-representative', label: 'Sales Representative' },
      { value: 'business-analyst', label: 'Business Analyst' },
      { value: 'ui-ux-designer', label: 'UI/UX Designer' },
      { value: 'project-manager', label: 'Project Manager' },
      { value: 'financial-analyst', label: 'Financial Analyst' },
      { value: 'hr-manager', label: 'HR Manager' },
      { value: 'devops-engineer', label: 'DevOps Engineer' },
      { value: 'content-writer', label: 'Content Writer' }
    ];
  }
}

/**
 * Check API health
 */
export async function checkApiHealth(): Promise<{ status: string; message: string; timestamp: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const result = await response.json();
    return result;
  } catch (error) {
    throw new Error('API health check failed');
  }
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Validate file before upload
 */
export function validateResumeFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size (${formatFileSize(file.size)}) exceeds the maximum limit of 10MB.`
    };
  }

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Only PDF, DOC, and DOCX files are supported.'
    };
  }

  return { valid: true };
}