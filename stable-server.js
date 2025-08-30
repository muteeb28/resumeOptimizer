import http from 'http';
import { parse as parseUrl } from 'url';
import { parse as parseQuery } from 'querystring';
import formidable from 'formidable';
import fs from 'fs';
import { optimizeResume } from './server/services/resumeOptimizer.js';
import { extractTextFromFile } from './server/services/fileProcessor.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = 3004;

// CORS headers
function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(res);
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const url = parseUrl(req.url, true);
  
  // Health check
  if (url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', message: 'Server running' }));
    return;
  }
  
  // Target roles
  if (url.pathname === '/api/target-roles') {
    const roles = [
      { value: 'software-engineer', label: 'Software Engineer' },
      { value: 'data-scientist', label: 'Data Scientist' },
      { value: 'product-manager', label: 'Product Manager' },
      { value: 'marketing-manager', label: 'Marketing Manager' },
      { value: 'devops-engineer', label: 'DevOps Engineer' }
    ];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: roles }));
    return;
  }
  
  // Resume optimization
  if (url.pathname === '/api/optimize-resume' && req.method === 'POST') {
    try {
      const form = formidable({ 
        uploadDir: './uploads',
        keepExtensions: true,
        maxFileSize: 10 * 1024 * 1024
      });
      
      const [fields, files] = await form.parse(req);
      
      const targetRole = fields.targetRole?.[0];
      const file = files.resume?.[0];
      
      if (!file || !targetRole) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'File and role required' }));
        return;
      }
      
      console.log(`Processing ${file.originalFilename} for ${targetRole}`);
      
      const text = await extractTextFromFile(file.filepath, file.mimetype);
      const result = await optimizeResume(text, targetRole);
      
      // Cleanup
      try { fs.unlinkSync(file.filepath); } catch(e) {}
      
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        data: {
          originalText: text,
          optimizedResume: result.optimizedResume,
          improvements: result.improvements,
          stats: result.stats,
          targetRole
        }
      }));
      
    } catch (error) {
      console.error('Error:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: error.message }));
    }
    return;
  }
  
  // 404
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`🚀 Stable server running on http://localhost:${PORT}`);
  console.log(`🤖 Gemini API Key: ${process.env.GEMINI_API_KEY ? 'Configured' : 'Missing'}`);
});

// Keep alive
process.stdin.resume();