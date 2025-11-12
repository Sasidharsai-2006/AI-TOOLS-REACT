import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ToolPage.css';

const TextGeneration = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [generatedText, setGeneratedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');

  const handleGenerateText = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI text generation
    setTimeout(() => {
      const sampleTexts = [
        "The future of artificial intelligence holds immense potential for transforming how we work, create, and solve complex problems. With advancements in natural language processing and machine learning, AI tools are becoming increasingly sophisticated and accessible to professionals across various industries.",
        "Content creation in the digital age requires both creativity and efficiency. AI-powered writing tools can help streamline the process while maintaining quality and originality. These tools can assist with brainstorming, drafting, editing, and optimizing content for different platforms and audiences.",
        "Innovation in technology continues to accelerate at an unprecedented pace. From machine learning algorithms to neural networks, the capabilities of AI systems are expanding rapidly, opening new possibilities for automation, analysis, and creative expression."
      ];
      
      const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
      setGeneratedText(randomText);
      setIsGenerating(false);
    }, 2000);
  };

  const features = [
    {
      icon: 'fas fa-pen-fancy',
      title: 'Article Writing',
      description: 'Generate comprehensive articles on any topic with proper structure and flow'
    },
    {
      icon: 'fas fa-blog',
      title: 'Blog Generation',
      description: 'Create engaging blog posts with SEO optimization and reader engagement'
    },
    {
      icon: 'fas fa-book-open',
      title: 'Creative Stories',
      description: 'Craft compelling narratives and fictional content with rich character development'
    },
    {
      icon: 'fas fa-bullhorn',
      title: 'Marketing Copy',
      description: 'Write persuasive marketing materials that convert readers into customers'
    },
    {
      icon: 'fas fa-language',
      title: 'Multi-language Support',
      description: 'Generate content in multiple languages with cultural context awareness'
    },
    {
      icon: 'fas fa-magic',
      title: 'Style Customization',
      description: 'Adjust writing style, tone, and voice to match your brand or audience'
    }
  ];

  const useCases = [
    {
      title: 'Content Marketing',
      description: 'Create blog posts, social media content, and email campaigns',
      icon: 'fas fa-chart-line'
    },
    {
      title: 'Academic Writing',
      description: 'Generate research papers, essays, and academic content',
      icon: 'fas fa-graduation-cap'
    },
    {
      title: 'Business Communication',
      description: 'Write professional emails, reports, and business proposals',
      icon: 'fas fa-briefcase'
    },
    {
      title: 'Creative Writing',
      description: 'Develop stories, scripts, and creative content',
      icon: 'fas fa-palette'
    }
  ];

  const pricing = [
    {
      plan: 'Free',
      price: '$0',
      features: ['100 words per month', 'Basic templates', 'Standard support'],
      popular: false
    },
    {
      plan: 'Pro',
      price: '$29',
      period: '/month',
      features: ['Unlimited words', 'Advanced templates', 'Priority support', 'API access'],
      popular: true
    },
    {
      plan: 'Enterprise',
      price: 'Custom',
      features: ['Custom integrations', 'Dedicated support', 'White-label options', 'SLA guarantee'],
      popular: false
    }
  ];

  return (
    <div className="tool-page">
      {/* Hero Section */}
      <section className="tool-hero">
        <div className="container">
          <div className="tool-hero-content">
            <div className="tool-hero-text">
              <div className="tool-breadcrumb">
                <Link to="/tools">Tools</Link>
                <span>/</span>
                <span>Text Generation</span>
              </div>
              
              <h1>AI Text Generation</h1>
              <p className="tool-subtitle">
                Transform your ideas into compelling content with AI-powered text generation. 
                Create articles, blogs, marketing copy, and more in seconds.
              </p>
              
              <div className="tool-hero-stats">
                <div className="stat">
                  <span className="stat-number">4.8</span>
                  <span className="stat-label">User Rating</span>
                </div>
                <div className="stat">
                  <span className="stat-number">25K+</span>
                  <span className="stat-label">Active Users</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1M+</span>
                  <span className="stat-label">Words Generated</span>
                </div>
              </div>
              
              <div className="tool-hero-buttons">
                <button className="cta-button primary" onClick={() => setActiveTab('demo')}>
                  <i className="fas fa-play"></i>
                  Try Demo
                </button>
                <button className="cta-button secondary">
                  <i className="fas fa-rocket"></i>
                  Get Started
                </button>
              </div>
            </div>
            
            <div className="tool-hero-visual">
              <div className="text-generation-demo">
                <div className="demo-input">
                  <i className="fas fa-keyboard"></i>
                  <span>Input Prompt</span>
                </div>
                <div className="demo-arrow">
                  <i className="fas fa-arrow-down"></i>
                </div>
                <div className="demo-output">
                  <i className="fas fa-file-alt"></i>
                  <span>Generated Text</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="tool-navigation">
        <div className="container">
          <nav className="tool-tabs">
            <button
              className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <i className="fas fa-info-circle"></i>
              Overview
            </button>
            <button
              className={`tab ${activeTab === 'demo' ? 'active' : ''}`}
              onClick={() => setActiveTab('demo')}
            >
              <i className="fas fa-play"></i>
              Live Demo
            </button>
            <button
              className={`tab ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              <i className="fas fa-star"></i>
              Features
            </button>
            <button
              className={`tab ${activeTab === 'pricing' ? 'active' : ''}`}
              onClick={() => setActiveTab('pricing')}
            >
              <i className="fas fa-tag"></i>
              Pricing
            </button>
          </nav>
        </div>
      </section>

      {/* Tab Content */}
      <section className="tool-content">
        <div className="container">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="tab-content overview">
              <div className="overview-grid">
                <div className="overview-main">
                  <h2>What is AI Text Generation?</h2>
                  <p>
                    AI Text Generation is a revolutionary technology that uses advanced language models 
                    to create human-like text content. Our tool leverages state-of-the-art natural 
                    language processing to generate high-quality, contextually relevant content for 
                    various purposes.
                  </p>
                  
                  <h3>How It Works</h3>
                  <div className="how-it-works">
                    <div className="step">
                      <div className="step-number">1</div>
                      <div className="step-content">
                        <h4>Input Your Prompt</h4>
                        <p>Describe what you want to create, including topic, style, and length</p>
                      </div>
                    </div>
                    <div className="step">
                      <div className="step-number">2</div>
                      <div className="step-content">
                        <h4>AI Processing</h4>
                        <p>Our advanced AI analyzes your requirements and generates appropriate content</p>
                      </div>
                    </div>
                    <div className="step">
                      <div className="step-number">3</div>
                      <div className="step-content">
                        <h4>Get Your Content</h4>
                        <p>Receive high-quality, ready-to-use text that matches your specifications</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="overview-sidebar">
                  <div className="use-cases">
                    <h3>Use Cases</h3>
                    {useCases.map((useCase, index) => (
                      <div key={index} className="use-case">
                        <i className={useCase.icon}></i>
                        <div>
                          <h4>{useCase.title}</h4>
                          <p>{useCase.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Demo Tab */}
          {activeTab === 'demo' && (
            <div className="tab-content demo">
              <h2>Try AI Text Generation</h2>
              <p>Experience the power of AI text generation with our interactive demo</p>
              
              <div className="demo-container">
                <div className="demo-input-section">
                  <h3>Input Prompt</h3>
                  <textarea
                    placeholder="Describe what you want to generate. For example: 'Write a blog post about the future of artificial intelligence'"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows="4"
                  />
                  <button 
                    className="generate-button"
                    onClick={handleGenerateText}
                    disabled={!prompt.trim() || isGenerating}
                  >
                    {isGenerating ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i>
                        Generating...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-magic"></i>
                        Generate Text
                      </>
                    )}
                  </button>
                </div>
                
                <div className="demo-output-section">
                  <h3>Generated Text</h3>
                  <div className="output-display">
                    {generatedText ? (
                      <div className="generated-content">
                        <p>{generatedText}</p>
                        <div className="output-actions">
                          <button className="action-button">
                            <i className="fas fa-copy"></i>
                            Copy
                          </button>
                          <button className="action-button">
                            <i className="fas fa-download"></i>
                            Download
                          </button>
                          <button className="action-button">
                            <i className="fas fa-edit"></i>
                            Edit
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="output-placeholder">
                        <i className="fas fa-file-alt"></i>
                        <p>Your generated text will appear here</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <div className="tab-content features">
              <h2>Powerful Features</h2>
              <p>Discover what makes our AI Text Generation tool stand out</p>
              
              <div className="features-grid">
                {features.map((feature, index) => (
                  <div key={index} className="feature-card">
                    <div className="feature-icon">
                      <i className={feature.icon}></i>
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pricing Tab */}
          {activeTab === 'pricing' && (
            <div className="tab-content pricing">
              <h2>Simple, Transparent Pricing</h2>
              <p>Choose the plan that best fits your needs</p>
              
              <div className="pricing-grid">
                {pricing.map((plan, index) => (
                  <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                    {plan.popular && <div className="popular-badge">Most Popular</div>}
                    <h3>{plan.plan}</h3>
                    <div className="price">
                      <span className="amount">{plan.price}</span>
                      {plan.period && <span className="period">{plan.period}</span>}
                    </div>
                    <ul>
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>
                          <i className="fas fa-check"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="pricing-button">
                      {plan.plan === 'Free' ? 'Get Started' : 'Choose Plan'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="tool-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Content Creation?</h2>
            <p>Join thousands of users who are already creating amazing content with AI</p>
            <div className="cta-buttons">
              <button className="cta-button primary">
                <i className="fas fa-rocket"></i>
                Start Free Trial
              </button>
              <button className="cta-button secondary">
                <i className="fas fa-play"></i>
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TextGeneration;
