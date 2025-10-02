import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables FIRST before importing other modules
dotenv.config({ path: join(__dirname, '..', '.env') });

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';

// Import our ENHANCED services AFTER dotenv is configured
import { optimizeResumeWithPagePreservation } from './services/enhancedResumeOptimizer.js';
import { extractTextFromFileWithStructure, extractTextFromFile, cleanExtractedText } from './services/enhancedFileProcessor.js';
import { generatePDF, generatePDFFromURL } from './services/pdfGenerator.js';
import { createPaymentTransaction, verifyPayment, getPaymentStatus } from './services/easebuzzPayment.js';

const app = express();
const PORT = process.env.PORT || 3007;

// Create uploads directory if it doesn't exist
const uploadsDir = join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed'), false);
    }
  }
});

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:5176',
    'http://localhost:5177',
    'http://localhost:5178',
    'http://localhost:5179',
    'http://localhost:5180',
    'http://localhost:5181',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:4173'
  ],
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Resume Optimizer API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      optimizeResume: 'POST /api/optimize-resume',
      optimizeResumeStream: 'POST /api/optimize-resume-stream',
      targetRoles: 'GET /api/target-roles',
      generatePdf: 'POST /api/generate-pdf'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Resume Optimizer API is running',
    timestamp: new Date().toISOString()
  });
});

// Resume optimization endpoint with streaming progress
app.post('/api/optimize-resume-stream', upload.single('resume'), async (req, res) => {
  process.stdout.write('📥 RECEIVED STREAMING REQUEST\n');
  process.stdout.write(`Request body: ${JSON.stringify(req.body)}\n`);
  process.stdout.write(`File: ${req.file ? req.file.originalname : 'No file'}\n`);

  // Set up Server-Sent Events
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Cache-Control'
  });

  // Progress callback function
  const sendProgress = (step, message, data = null) => {
    const progressData = {
      step,
      message,
      timestamp: new Date().toISOString(),
      data
    };
    res.write(`data: ${JSON.stringify(progressData)}\n\n`);
  };

  try {
    const { targetRole, fileData, options, originalPageCount } = req.body;
    const file = req.file;

    // Validation
    if (!file && !fileData) {
      sendProgress('error', 'Either resume file or file data is required');
      res.end();
      return;
    }

    if (!targetRole) {
      sendProgress('error', 'Target role is required');
      res.end();
      return;
    }

    sendProgress('start', `Starting resume optimization for ${targetRole}...`);

    console.log(`Processing resume optimization for role: ${targetRole}`);
    if (originalPageCount) {
      console.log(`📄 Original PDF page count: ${originalPageCount}`);
    }
    if (file) {
      console.log(`File: ${file.originalname}, Size: ${file.size} bytes`);
      sendProgress('file-processing', `Processing file: ${file.originalname}...`);
    } else {
      console.log(`File: Direct text data, Size: ${fileData.length} characters`);
      sendProgress('file-processing', 'Processing provided text data...');
    }

    // Enhanced text extraction with structure preservation
    let resumeText, fileStructure = null;
    
    if (fileData) {
      // Direct text data provided
      resumeText = fileData;
      fileStructure = {
        format: 'direct_text',
        originalPageCount: originalPageCount ? parseInt(originalPageCount) : 1
      };
    } else {
      // Extract from file with enhanced structure awareness
      sendProgress('extracting', `Extracting text from ${file.originalname} with structure preservation...`);
      const extractionResult = await extractTextFromFileWithStructure(file.path, file.mimetype);
      resumeText = extractionResult.text;
      fileStructure = extractionResult.structure;
      
      console.log(`📄 [Enhanced Server] File extraction complete:`);
      console.log(`   - Format: ${fileStructure.format}`);
      console.log(`   - Original pages: ${fileStructure.originalPageCount || fileStructure.estimatedPageCount}`);
      console.log(`   - Is multi-page: ${fileStructure.isMultiPage}`);
    }

    if (!resumeText || resumeText.trim().length === 0) {
      sendProgress('error', 'Could not extract text from the uploaded file');
      res.end();
      return;
    }

    // Use original page count from PDF if available, otherwise from file structure
    const actualPageCount = originalPageCount ? parseInt(originalPageCount) : 
                           (fileStructure?.originalPageCount || fileStructure?.estimatedPageCount || 1);
    
    sendProgress('text-extracted', `Extracted ${resumeText.length} characters from ${actualPageCount}-page resume`);
    console.log(`📄 [Enhanced Server] Text extracted: ${resumeText.length} characters from ${actualPageCount} pages`);
    console.log(`📡 [Enhanced Server] About to call optimizeResumeWithPagePreservation with STRICT page preservation...`);

    // Optimize resume using ENHANCED AI with STRICT page preservation
    const optimizationResult = await optimizeResumeWithPagePreservation(resumeText, targetRole, { 
      ...options, 
      progressCallback: sendProgress, 
      originalPageCount: actualPageCount,
      fileStructure: fileStructure
    });

    console.log(`📡 Server: optimizeResume completed successfully`);
    console.log(`📡 Server: Received ${optimizationResult.templates?.length || 0} templates`);

    // Clean up uploaded file
    if (file) {
      try {
        fs.unlinkSync(file.path);
      } catch (cleanupError) {
        console.warn('Warning: Could not delete uploaded file:', cleanupError.message);
      }
    }

    // Send final result
    sendProgress('completed', 'Resume optimization completed successfully!', {
      templates: optimizationResult.templates,
      improvements: optimizationResult.improvements,
      stats: optimizationResult.stats,
      keyChanges: optimizationResult.keyChanges,
      targetRole: targetRole
    });

    res.end();

  } catch (error) {
    console.error('📡 Server: Resume optimization error caught:', error);
    console.error('📡 Server: Error type:', typeof error);
    console.error('📡 Server: Error message:', error.message);
    console.error('📡 Server: Error stack:', error.stack);

    sendProgress('error', error.message || 'Failed to optimize resume. Please try again.');

    // Clean up uploaded file in case of error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (cleanupError) {
        console.warn('Warning: Could not delete uploaded file after error:', cleanupError.message);
      }
    }

    console.log('📡 Server: Ending streaming response due to error');
    res.end();
  }
});

// Resume optimization endpoint (legacy, non-streaming)
app.post('/api/optimize-resume', upload.single('resume'), async (req, res) => {
  process.stdout.write('📥 RECEIVED REQUEST\n');
  process.stdout.write(`Request body: ${JSON.stringify(req.body)}\n`);
  process.stdout.write(`File: ${req.file ? req.file.originalname : 'No file'}\n`);
  
  try {
    const { targetRole, fileData, options, originalPageCount } = req.body;
    const file = req.file;

    // Validation - allow either file upload or direct text data
    if (!file && !fileData) {
      return res.status(400).json({
        success: false,
        error: 'Either resume file or file data is required'
      });
    }

    if (!targetRole) {
      return res.status(400).json({
        success: false,
        error: 'Target role is required'
      });
    }

    console.log(`Processing resume optimization for role: ${targetRole}`);
    if (originalPageCount) {
      console.log(`📄 Original PDF page count: ${originalPageCount}`);
    }
    if (file) {
      console.log(`File: ${file.originalname}, Size: ${file.size} bytes`);
    } else {
      console.log(`File: Direct text data, Size: ${fileData.length} characters`);
    }

    // Enhanced text extraction with structure preservation (legacy endpoint)
    let resumeText, fileStructure = null;
    
    if (fileData) {
      // Direct text data provided
      resumeText = fileData;
      fileStructure = {
        format: 'direct_text',
        originalPageCount: originalPageCount ? parseInt(originalPageCount) : 1
      };
    } else {
      // Extract from file with enhanced structure awareness
      const extractionResult = await extractTextFromFileWithStructure(file.path, file.mimetype);
      resumeText = extractionResult.text;
      fileStructure = extractionResult.structure;
      
      console.log(`📄 [Enhanced Server] Legacy endpoint - File extraction complete:`);
      console.log(`   - Format: ${fileStructure.format}`);
      console.log(`   - Original pages: ${fileStructure.originalPageCount || fileStructure.estimatedPageCount}`);
    }
    
    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Could not extract text from the uploaded file. Please ensure the file contains readable text.'
      });
    }

    // Use original page count from PDF if available, otherwise from file structure
    const actualPageCount = originalPageCount ? parseInt(originalPageCount) : 
                           (fileStructure?.originalPageCount || fileStructure?.estimatedPageCount || 1);

    console.log(`📄 [Enhanced Server] Legacy endpoint - Extracted ${resumeText.length} characters from ${actualPageCount} pages`);

    // Optimize resume using ENHANCED AI with STRICT page preservation
    const optimizationResult = await optimizeResumeWithPagePreservation(resumeText, targetRole, { 
      ...options, 
      originalPageCount: actualPageCount,
      fileStructure: fileStructure
    });
    // Clean up uploaded file
    if (file) {
      try {
        fs.unlinkSync(file.path);
      } catch (cleanupError) {
        console.warn('Warning: Could not delete uploaded file:', cleanupError.message);
      }
    }

    // Enhanced logging for page preservation
    console.log(`📤 [Enhanced Server] Sending response with templates:`, optimizationResult.templates ? optimizationResult.templates.length : 'NONE');
    console.log(`📤 [Enhanced Server] Template names:`, optimizationResult.templates ? optimizationResult.templates.map(t => t.name) : 'NO TEMPLATES');
    console.log(`🔑 [Enhanced Server] Template styles:`, optimizationResult.templates ? optimizationResult.templates.map(t => t.style || 'no-style') : 'NO STYLES');
    
    // Confirm page preservation in templates
    if (optimizationResult.templates) {
      optimizationResult.templates.forEach((template, index) => {
        const pageCount = template.content?.originalPageCount || 'UNKNOWN';
        const formatType = template.content?.formatType || 'UNKNOWN';
        console.log(`📄 [Enhanced Server] Template ${index + 1} (${template.style}): ${pageCount} pages, ${formatType} format`);
      });
      
      const seniorModern = optimizationResult.templates.find(t => t.style === 'senior-modern');
      const conciseClassic = optimizationResult.templates.find(t => t.style === 'concise-classic');
      console.log(`🎯 [Enhanced Server] Senior Modern template: ${seniorModern ? '✅ YES' : '❌ NO'}`);
      console.log(`📋 [Enhanced Server] Concise Classic template: ${conciseClassic ? '✅ YES' : '❌ NO'}`);
    }
    
    // Log page preservation confirmation
    if (optimizationResult.pagePreservation) {
      console.log(`📄 [Enhanced Server] PAGE PRESERVATION CONFIRMED:`);
      console.log(`   - Original: ${optimizationResult.pagePreservation.originalPageCount} pages`);
      console.log(`   - Preserved: ${optimizationResult.pagePreservation.preservedPageCount} pages`);
      console.log(`   - Strict Preservation: ${optimizationResult.pagePreservation.strictPreservation}`);
    }

    // Return optimized resume
    const responseData = {
      success: true,
      data: {
        originalText: resumeText,
        templates: optimizationResult.templates,
        improvements: optimizationResult.improvements,
        stats: optimizationResult.stats,
        keyChanges: optimizationResult.keyChanges,
        targetRole: targetRole
      }
    };
    
    console.log('📤 Full response structure:', Object.keys(responseData.data));
    res.json(responseData);

  } catch (error) {
    console.error('Resume optimization error:', error);
    console.error('Error stack:', error.stack);

    // Clean up uploaded file in case of error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (cleanupError) {
        console.warn('Warning: Could not delete uploaded file after error:', cleanupError.message);
      }
    }

    res.status(500).json({
      success: false,
      error: error.message || 'Failed to optimize resume. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Get available target roles
app.get('/api/target-roles', (req, res) => {
  const roles = [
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
    { value: 'content-writer', label: 'Content Writer' },
    { value: 'cybersecurity-specialist', label: 'Cybersecurity Specialist' },
    { value: 'cloud-architect', label: 'Cloud Architect' },
    { value: 'frontend-developer', label: 'Frontend Developer' }
  ];

  res.json({
    success: true,
    data: roles
  });
});

// PDF generation endpoint
app.post('/api/generate-pdf', async (req, res) => {
  try {
    const { html, options = {} } = req.body;

    if (!html) {
      return res.status(400).json({
        success: false,
        error: 'HTML content is required'
      });
    }

    console.log('🚀 Generating PDF with Puppeteer...');
    console.log(`📄 HTML length: ${html.length} characters`);

    const pdfBuffer = await generatePDF(html, options);

    console.log('✅ PDF generated successfully');
    console.log(`📦 PDF size: ${pdfBuffer.length} bytes`);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=resume.pdf');
    res.send(pdfBuffer);

  } catch (error) {
    console.error('❌ PDF generation error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate PDF'
    });
  }
});

// Payment Gateway Routes

// Create payment transaction
app.post('/api/payment/create', async (req, res) => {
  try {
    console.log('💳 Creating payment transaction...');

    const { firstname, email, phone, amount } = req.body;

    // Validation
    if (!firstname || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
    }

    const paymentData = {
      firstname,
      email,
      phone: phone || '9999999999',
      amount: amount || '199',
      productinfo: 'AI Resume Optimization - PDF Download',
      surl: `http://localhost:${PORT}/api/payment/success`,
      furl: `http://localhost:${PORT}/api/payment/failure`
    };

    const result = await createPaymentTransaction(paymentData);

    console.log('✅ Payment transaction created successfully');
    res.json(result);

  } catch (error) {
    console.error('❌ Payment creation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Payment success callback
app.post('/api/payment/success', async (req, res) => {
  try {
    console.log('✅ Payment success callback received');

    const verificationResult = await verifyPayment(req.body);

    if (verificationResult.success) {
      // Redirect to frontend with success status
      res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5174'}?status=success&txnid=${verificationResult.txnid}`);
    } else {
      res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5174'}?status=failure`);
    }

  } catch (error) {
    console.error('❌ Payment success handler error:', error);
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5174'}?status=failure`);
  }
});

// Payment failure callback
app.post('/api/payment/failure', async (req, res) => {
  console.log('❌ Payment failure callback received');
  res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5174'}?status=failure&txnid=${req.body.txnid || 'unknown'}`);
});

// Get payment status
app.get('/api/payment/status/:txnid', async (req, res) => {
  try {
    const { txnid } = req.params;
    const status = await getPaymentStatus(txnid);
    res.json(status);
  } catch (error) {
    console.error('❌ Payment status error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'File size too large. Maximum size is 10MB.'
      });
    }
  }

  res.status(500).json({
    success: false,
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'API endpoint not found'
  });
});

const server = app.listen(PORT, () => {
  console.log(`🚀 ENHANCED Resume Optimizer API server running on port ${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🤖 Gemini API Key: ${process.env.GEMINI_API_KEY ? 'Configured' : 'Missing'}`);
  console.log(`📄 NEW FEATURE: STRICT page count preservation - 1 page in = 1 page out, 3 pages in = 3 pages out`);
  console.log(`✨ Enhanced services loaded: File Processor, Resume Parser, Resume Optimizer`);
});

server.on('error', (error) => {
  console.error('❌ Server error:', error);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

export default app;



