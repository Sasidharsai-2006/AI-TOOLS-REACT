import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="gradient-text">Your Gateway to AI Innovation</span>
          </h1>
          <p className="hero-subtitle">
            Discover cutting-edge AI tools that transform the way you work, create, and innovate. 
            From content creation to data analysis, we've curated the best AI solutions for every need.
          </p>
          <div className="hero-buttons">
            <Link to="/tools" className="cta-button primary">
              <i className="fas fa-rocket"></i>
              Explore Tools
            </Link>
            <Link to="/categories" className="cta-button secondary">
              <i className="fas fa-th-large"></i>
              Browse Categories
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">100+</span>
              <span className="stat-label">AI Tools</span>
            </div>
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Users</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-elements">
            <div className="element element-1">
              <i className="fas fa-robot"></i>
            </div>
            <div className="element element-2">
              <i className="fas fa-lightbulb"></i>
            </div>
            <div className="element element-3">
              <i className="fas fa-rocket"></i>
            </div>
            <div className="element element-4">
              <i className="fas fa-brain"></i>
            </div>
            <div className="element element-5">
              <i className="fas fa-chart-line"></i>
            </div>
          </div>
          <div className="hero-illustration">
            <div className="ai-brain">
              <i className="fas fa-brain"></i>
            </div>
            <div className="neural-network">
              <div className="node"></div>
              <div className="node"></div>
              <div className="node"></div>
              <div className="connection"></div>
              <div className="connection"></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
