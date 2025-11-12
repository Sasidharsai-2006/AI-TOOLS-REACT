import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 2,
      title: "Smart Automation Solutions",
      icon: "fas fa-robot",
      description: "Automate repetitive tasks and workflows with intelligent AI agents that learn and adapt.",
      features: [
        "Workflow automation",
        "Task scheduling",
        "Process optimization",
        "Integration management",
        "Performance monitoring"
      ],
      benefits: [
        "90% time savings",
        "Error reduction",
        "Scalable operations",
        "24/7 availability"
      ],
      price: "From $79/month",
      popular: false
    },
    {
      id: 3,
      title: "AI Consulting & Strategy",
      icon: "fas fa-lightbulb",
      description: "Expert guidance on implementing AI solutions that drive business growth and innovation.",
      features: [
        "AI strategy development",
        "Technology assessment",
        "Implementation planning",
        "Team training",
        "Ongoing support"
      ],
      benefits: [
        "Expert guidance",
        "Custom solutions",
        "Risk mitigation",
        "ROI optimization"
      ],
      price: "Custom pricing",
      popular: false
    }
  ];

  

  return (
    <section className="services-section" id="services">
      <div className="container">
        

        {/* Service Cards */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className={`service-card ${activeService === index ? 'active' : ''} ${service.popular ? 'popular' : ''}`}
              onClick={() => setActiveService(index)}
            >
              {service.popular && (
                <div className="popular-badge">
                  <i className="fas fa-star"></i>
                  Most Popular
                </div>
              )}
              
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <div className="service-features">
                <h4>Key Features:</h4>
                <ul>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="service-benefits">
                <h4>Benefits:</h4>
                <ul>
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx}>
                      <i className="fas fa-arrow-up"></i>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="service-price">
                <span className="price">{service.price}</span>
                <button className="get-started-btn">
                  Get Started
                  <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Service Details */}
        <div className="service-details">
          <div className="details-content">
            <div className="details-header">
              <h3>{services[activeService].title}</h3>
              <p>{services[activeService].description}</p>
            </div>
            
            <div className="details-grid">
              <div className="details-features">
                <h4>What's Included</h4>
                <div className="feature-list">
                  {services[activeService].features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <i className="fas fa-check-circle"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="details-benefits">
                <h4>Why Choose This Service</h4>
                <div className="benefit-list">
                  {services[activeService].benefits.map((benefit, idx) => (
                    <div key={idx} className="benefit-item">
                      <i className="fas fa-rocket"></i>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="cta-section">
              <h4>Ready to Get Started?</h4>
              <p>Join thousands of businesses already using our AI solutions</p>
              <div className="cta-buttons">
                <button className="primary-btn">
                  <i className="fas fa-play"></i>
                  Start Free Trial
                </button>
                <button className="secondary-btn">
                  <i className="fas fa-phone"></i>
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        

        {/* Stats Section */}
        <div className="services-stats">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">AI Models</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
