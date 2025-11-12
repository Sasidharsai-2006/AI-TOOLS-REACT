import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#team' },
      { name: 'Careers', href: '#careers' },
      { name: 'Press', href: '#press' },
      { name: 'Blog', href: '#blog' }
    ],
    services: [
      { name: 'AI Content Creation', href: '#services' },
      { name: 'Data Analysis', href: '#services' },
      { name: 'Process Automation', href: '#services' },
      { name: 'AI Consulting', href: '#services' },
      { name: 'Custom Solutions', href: '#services' }
    ],
    resources: [
      { name: 'Documentation', href: '#docs' },
      { name: 'API Reference', href: '#api' },
      { name: 'Tutorials', href: '#tutorials' },
      { name: 'Case Studies', href: '#cases' },
      { name: 'Webinars', href: '#webinars' }
    ],
    support: [
      { name: 'Help Center', href: '#help' },
      { name: 'Contact Support', href: '#contact' },
      { name: 'Status Page', href: '#status' },
      { name: 'Community Forum', href: '#community' },
      { name: 'Training', href: '#training' }
    ]
  };

  const socialLinks = [
    { icon: "fab fa-linkedin", link: "https://linkedin.com", label: "LinkedIn", color: "#0077b5" },
    { icon: "fab fa-twitter", link: "https://twitter.com", label: "Twitter", color: "#1da1f2" },
    { icon: "fab fa-facebook", link: "https://facebook.com", label: "Facebook", color: "#1877f2" },
    { icon: "fab fa-instagram", link: "https://instagram.com", label: "Instagram", color: "#e4405f" },
    { icon: "fab fa-youtube", link: "https://youtube.com", label: "YouTube", color: "#ff0000" },
    { icon: "fab fa-github", link: "https://github.com", label: "GitHub", color: "#333" }
  ];

  const newsletterSignup = {
    title: 'Stay Updated',
    description: 'Get the latest AI insights, product updates, and industry news delivered to your inbox.',
    placeholder: 'Enter your email address'
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    
    if (email) {
      // Simulate newsletter signup
      alert(`Thank you for subscribing with: ${email}`);
      e.target.reset();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Company Info */}
            <div className="footer-section company-info">
              <div className="footer-logo">
                <i className="fas fa-brain"></i>
                <span>AI Tech Solutions</span>
              </div>
              <p className="company-description">
                Empowering businesses with cutting-edge AI solutions that drive innovation, 
                efficiency, and growth in the digital age.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className="social-link"
                    aria-label={social.label}
                    style={{ '--social-color': social.color }}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="footer-section">
              <h4>Company</h4>
              <ul className="footer-links">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul className="footer-links">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Resources</h4>
              <ul className="footer-links">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Support</h4>
              <ul className="footer-links">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Signup */}
            <div className="footer-section newsletter-section">
              <h4>{newsletterSignup.title}</h4>
              <p>{newsletterSignup.description}</p>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder={newsletterSignup.placeholder}
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} AI Tech Solutions. All rights reserved.</p>
            </div>
            
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
              <a href="#security">Security</a>
            </div>

            <div className="scroll-to-top">
              <button onClick={scrollToTop} className="scroll-btn" aria-label="Scroll to top">
                <i className="fas fa-arrow-up"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="floating-actions">
        <button className="floating-btn chat-btn" aria-label="Chat with us">
          <i className="fas fa-comments"></i>
          <span className="btn-tooltip">Chat with us</span>
        </button>
        
        <button className="floating-btn help-btn" aria-label="Get help">
          <i className="fas fa-question-circle"></i>
          <span className="btn-tooltip">Get help</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
