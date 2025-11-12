import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';

const Categories = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    {
      id: 1,
      name: 'Content Creation',
      description: 'AI-powered tools for writing, editing, and content generation',
      icon: 'fas fa-pen-fancy',
      color: '#6366f1',
      tools: ['Text Generation', 'Article Writer', 'Blog Generator', 'Copywriting'],
      route: '/categories/content-creation'
    },
    {
      id: 2,
      name: 'Creative Design',
      description: 'AI tools for graphic design, image creation, and visual content',
      icon: 'fas fa-palette',
      color: '#ec4899',
      tools: ['Image Creation', 'Logo Designer', 'Style Transfer', 'Art Generator'],
      route: '/categories/creative-design'
    },
    {
      id: 3,
      name: 'Business & Analytics',
      description: 'AI solutions for business intelligence and data analysis',
      icon: 'fas fa-chart-line',
      color: '#10b981',
      tools: ['Data Analytics', 'Business Insights', 'Predictive Analytics', 'Report Generator'],
      route: '/categories/business-analytics'
    },
    {
      id: 4,
      name: 'Education & Learning',
      description: 'AI-powered educational tools and learning platforms',
      icon: 'fas fa-graduation-cap',
      color: '#f59e0b',
      tools: ['Language Learning', 'Tutoring AI', 'Study Assistant', 'Knowledge Base'],
      route: '/categories/education-learning'
    },
    {
      id: 5,
      name: 'Automation',
      description: 'AI automation tools for workflow optimization',
      icon: 'fas fa-cogs',
      color: '#8b5cf6',
      tools: ['Workflow Automation', 'Task Scheduler', 'Process Optimization', 'Smart Automation'],
      route: '/categories/automation'
    },
    {
      id: 6,
      name: 'Communication',
      description: 'AI communication tools for better interaction',
      icon: 'fas fa-comments',
      color: '#06b6d4',
      tools: ['Voice Assistant', 'Translation', 'Chat Bot', 'Speech Recognition'],
      route: '/categories/communication'
    }
  ];

  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div className="section-header">
          <h2>Tool Categories</h2>
          <p>Explore AI tools organized by their primary function and use case</p>
        </div>
        
        <div className="categories-grid">
          {categories.map(category => (
            <div
              key={category.id}
              className="category-card"
              style={{ '--category-color': category.color }}
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <div className="category-icon">
                <i className={category.icon}></i>
              </div>
              
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
              
              <div className="category-tools">
                <h4>Popular Tools:</h4>
                <ul>
                  {category.tools.map((tool, index) => (
                    <li key={index}>{tool}</li>
                  ))}
                </ul>
              </div>
              
              <Link to={category.route} className="category-button">
                <span>Browse {category.name}</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
              
              {hoveredCategory === category.id && (
                <div className="category-hover-effect"></div>
              )}
            </div>
          ))}
        </div>

        <div className="categories-cta">
          <h3>Can't find what you're looking for?</h3>
          <p>Explore our complete collection of AI tools</p>
          <Link to="/tools" className="cta-button">
            <i className="fas fa-search"></i>
            View All Tools
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Categories;
