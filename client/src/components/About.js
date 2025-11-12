import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2>About AI Tools Hub</h2>
              <p className="about-subtitle">
                We're passionate about bringing the latest AI innovations to creators, developers, and businesses worldwide.
              </p>
            </div>
            
            <div className="about-description">
              <p>
                Founded with a vision to democratize AI technology, AI Tools Hub serves as your comprehensive 
                gateway to the most cutting-edge artificial intelligence solutions available today. Our curated 
                collection represents the best tools in the rapidly evolving AI landscape, carefully selected 
                to meet the diverse needs of modern professionals.
              </p>
              
              <p>
                Whether you're a content creator looking to streamline your writing process, a developer 
                seeking intelligent coding assistance, or a business professional aiming to leverage AI for 
                data insights, we've got you covered. Our platform bridges the gap between complex AI 
                technology and practical, everyday applications.
              </p>
            </div>
            
            <div className="about-features">
              <div className="feature">
                <i className="fas fa-shield-alt"></i>
                <div>
                  <h4>Curated Quality</h4>
                  <p>Every tool is handpicked and tested for reliability and effectiveness</p>
                </div>
              </div>
              
              <div className="feature">
                <i className="fas fa-sync-alt"></i>
                <div>
                  <h4>Always Updated</h4>
                  <p>We continuously monitor and update our collection with the latest AI innovations</p>
                </div>
              </div>
              
              <div className="feature">
                <i className="fas fa-users"></i>
                <div>
                  <h4>Community Driven</h4>
                  <p>User feedback and reviews help us maintain the highest quality standards</p>
                </div>
              </div>
            </div>
            
            <div className="stats">
              <div className="stat">
                <h3>100+</h3>
                <p>AI Tools</p>
                <span className="stat-description">Curated and tested</span>
              </div>
              <div className="stat">
                <h3>50K+</h3>
                <p>Active Users</p>
                <span className="stat-description">Worldwide community</span>
              </div>
              <div className="stat">
                <h3>24/7</h3>
                <p>Support</p>
                <span className="stat-description">Always here to help</span>
              </div>
              <div className="stat">
                <h3>95%</h3>
                <p>Satisfaction</p>
                <span className="stat-description">User satisfaction rate</span>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="visual-container">
              <div className="ai-brain">
                <i className="fas fa-brain"></i>
                <div className="brain-glow"></div>
              </div>
              
              <div className="neural-network">
                <div className="node node-1"></div>
                <div className="node node-2"></div>
                <div className="node node-3"></div>
                <div className="node node-4"></div>
                <div className="connection conn-1"></div>
                <div className="connection conn-2"></div>
                <div className="connection conn-3"></div>
                <div className="connection conn-4"></div>
              </div>
              
              <div className="floating-icons">
                <i className="fas fa-robot"></i>
                <i className="fas fa-lightbulb"></i>
                <i className="fas fa-rocket"></i>
                <i className="fas fa-chart-line"></i>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mission-vision">
          <div className="mission">
            <h3>Our Mission</h3>
            <p>
              To democratize AI technology by providing easy access to the most powerful and 
              innovative AI tools, enabling individuals and organizations to achieve more with 
              artificial intelligence.
            </p>
          </div>
          
          <div className="vision">
            <h3>Our Vision</h3>
            <p>
              A world where AI technology is accessible to everyone, fostering innovation, 
              creativity, and progress across all industries and communities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
