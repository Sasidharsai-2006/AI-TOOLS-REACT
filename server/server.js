const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Example API endpoint for AI tools
app.get('/api/tools', (req, res) => {
  res.json({
    tools: [
      { id: 1, name: 'Text Generation', category: 'Content Creation', description: 'AI-powered content creation tools' },
      { id: 2, name: 'Image Creation', category: 'Creative Design', description: 'AI image generation from text descriptions' },
      { id: 3, name: 'Voice Assistant', category: 'Communication', description: 'Natural language processing tools' },
      { id: 4, name: 'Data Analytics', category: 'Business & Analytics', description: 'AI-powered business intelligence tools' },
      { id: 5, name: 'Code Assistant', category: 'Development', description: 'Programming and development AI tools' },
      { id: 6, name: 'Translation', category: 'Communication', description: 'Multi-language AI translation services' }
    ]
  });
});

// Example API endpoint for categories
app.get('/api/categories', (req, res) => {
  res.json({
    categories: [
      'Content Creation',
      'Creative Design', 
      'Business & Analytics',
      'Education & Learning',
      'Automation',
      'Communication'
    ]
  });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  // Here you would typically save to database or send email
  console.log('Contact form submission:', { name, email, message });
  
  res.json({ 
    success: true, 
    message: 'Thank you for your message! We will get back to you soon.' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});
