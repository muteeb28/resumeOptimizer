import dotenv from 'dotenv';

// Load environment variables FIRST before importing other modules
dotenv.config();

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

// Import our services AFTER dotenv is configured
import { optimizeResume } from './services/resumeOptimizer.js';
import { exportTextFromPdfInRedableFormat, extractTextFromFile } from './services/fileProcessor.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3001;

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
    'http://localhost:5175', 
    'http://localhost:3000',
    'http://localhost:3002'
  ],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Resume Optimizer API is running',
    timestamp: new Date().toISOString()
  });
});

// Resume optimization endpoint
app.post('/api/optimize-resume', upload.single('resume'), async (req, res) => {
  process.stdout.write('📥 RECEIVED REQUEST\n');
  process.stdout.write(`Request body: ${JSON.stringify(req.body)}\n`);
  process.stdout.write(`File: ${req.file ? req.file.originalname : 'No file'}\n`);
  
  try {
    const { targetRole, fileData } = req.body;
    const file = req.file;

    // Validation
    if (!file) {
      return res.status(400).json({
        success: false,
        error: 'No resume file uploaded'
      });
    }

    if (!targetRole) {
      return res.status(400).json({
        success: false,
        error: 'Target role is required'
      });
    }

    console.log(`Processing resume optimization for role: ${targetRole}`);
    console.log(`File: ${file.originalname}, Size: ${file.size} bytes`);

    // Extract text from uploaded file
    // const resumeText = await extractTextFromFile(file.path, file.mimetype);
    // const resumeText = await exportTextFromPdfInRedableFormat(file.path);
    const resumeText = targetRole; // TEMPORARY HARDCODED FOR TESTING
    
    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Could not extract text from the uploaded file. Please ensure the file contains readable text.'
      });
    }

    console.log(`Extracted ${resumeText.length} characters from resume`);

    // Optimize resume using Gemini AI
    const optimizationResult = await optimizeResume(resumeText, targetRole);
    // Clean up uploaded file
    try {
      fs.unlinkSync(file.path);
    } catch (cleanupError) {
      console.warn('Warning: Could not delete uploaded file:', cleanupError.message);
    }

    // Log the response data
    console.log('📤 Sending response with templates:', optimizationResult.templates ? optimizationResult.templates.length : 'NONE');
    console.log('📤 Template names:', optimizationResult.templates ? optimizationResult.templates.map(t => t.name) : 'NO TEMPLATES');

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
  console.log(`🚀 Resume Optimizer API server running on port ${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🤖 Gemini API Key: ${process.env.GEMINI_API_KEY ? 'Configured' : 'Missing'}`);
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