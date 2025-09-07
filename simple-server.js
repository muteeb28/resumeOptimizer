import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import { optimizeResume } from './server/services/resumeOptimizer.js';
import { extractTextFromFile } from './server/services/fileProcessor.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
const PORT = 3003;

// Create uploads directory
const uploadsDir = join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer
const upload = multer({
  dest: uploadsDir,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    cb(null, allowed.includes(file.mimetype));
  }
});

// Middleware
app.use(cors({ origin: 'http://localhost:3002', credentials: true }));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server running', timestamp: new Date().toISOString() });
});

// Target roles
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
    { value: 'content-writer', label: 'Content Writer' }
  ];
  res.json({ success: true, data: roles });
});

// Resume optimization
app.post('/api/optimize-resume', upload.single('resume'), async (req, res) => {
  try {
    const { targetRole } = req.body;
    const file = req.file;

    if (!file || !targetRole) {
      return res.status(400).json({ success: false, error: 'File and target role required' });
    }

    console.log(`Processing: ${file.originalname} for ${targetRole}`);
    
    // Extract text
    // const resumeText = await extractTextFromFile(file.path, file.mimetype);
    console.log9('askldfjaskl;dfja;sdf', targetRole)
    const resumeText = targetRole; // TEMPORARY HARDCODED FOR TESTING
    
    if (!resumeText?.trim()) {
      return res.status(400).json({ success: false, error: 'Could not extract text from file' });
    }

    console.log(`Extracted ${resumeText.length} characters`);
    
    // Optimize with AI
    const result = await optimizeResume(resumeText, targetRole);
    
    // Cleanup
    try { fs.unlinkSync(file.path); } catch(e) {}
    
    res.json({
      success: true,
      data: {
        originalText: resumeText,
        optimizedResume: result.optimizedResume,
        improvements: result.improvements,
        stats: result.stats,
        targetRole: targetRole
      }
    });

  } catch (error) {
    console.error('Optimization error:', error);
    
    if (req.file) {
      try { fs.unlinkSync(req.file.path); } catch(e) {}
    }
    
    res.status(500).json({
      success: false,
      error: 'Optimization failed: ' + error.message,
      details: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Simple Resume Optimizer API running on port ${PORT}`);
  console.log(`📝 Health: http://localhost:${PORT}/api/health`);
  console.log(`🤖 Gemini API Key: ${process.env.GEMINI_API_KEY ? 'Configured' : 'Missing'}`);
});

// Keep alive
process.on('SIGTERM', () => process.exit(0));
process.on('SIGINT', () => process.exit(0));