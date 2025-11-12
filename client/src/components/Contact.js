import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const services = [
    "AI Content Creation",
    "Data Analysis",
    "Process Automation",
    "AI Consulting",
    "Custom Solution",
    "Other"
  ];

  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Office Location",
      details: "123 AI Innovation Drive, Tech Valley, CA 94000",
      link: "https://maps.google.com"
    },
    {
      icon: "fas fa-phone",
      title: "Phone Number",
      details: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: "fas fa-envelope",
      title: "Email Address",
      details: "hello@aitech.com",
      link: "mailto:hello@aitech.com"
    },
    {
      icon: "fas fa-clock",
      title: "Business Hours",
      details: "Mon-Fri: 9AM-6PM PST",
      link: "#business-hours"
    }
  ];

  const socialLinks = [
    { icon: "fab fa-linkedin", link: "#", label: "LinkedIn" },
    { icon: "fab fa-twitter", link: "#", label: "Twitter" },
    { icon: "fab fa-facebook", link: "#", label: "Facebook" },
    { icon: "fab fa-instagram", link: "#", label: "Instagram" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      service: '',
      message: ''
    });
    setErrors({});
    setSubmitSuccess(false);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        {/* Header */}
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p className="contact-subtitle">
            Ready to transform your business with AI? Let's discuss how we can help 
            you achieve your goals and drive innovation forward.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Form */}
          <div className="contact-form-container">
            <div className="form-header">
              <h3>Send Us a Message</h3>
              <p>Fill out the form below and we'll get back to you within 24 hours.</p>
            </div>

            {submitSuccess ? (
              <div className="success-message">
                <div className="success-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for reaching out. We'll get back to you soon with a detailed response.</p>
                <button className="reset-btn" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={errors.name ? 'error' : ''}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? 'error' : ''}
                      placeholder="Enter your email address"
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Enter your company name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service of Interest</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={errors.message ? 'error' : ''}
                    placeholder="Tell us about your project, goals, or any questions you have..."
                  ></textarea>
                  {errors.message && <span className="error-message">{errors.message}</span>}
                </div>

                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="contact-info">
            <div className="info-header">
              <h3>Contact Information</h3>
              <p>Reach out to us through any of these channels or visit our office.</p>
            </div>

            <div className="info-items">
              {contactInfo.map((item, index) => (
                <div key={index} className="info-item">
                  <div className="info-icon">
                    <i className={item.icon}></i>
                  </div>
                  <div className="info-content">
                    <h4>{item.title}</h4>
                    <a href={item.link} className="info-link">
                      {item.details}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              <h4>Follow Us</h4>
              <div className="social-icons">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index} 
                    href={social.link} 
                    className="social-icon"
                    aria-label={social.label}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            <div className="office-hours">
              <h4>Office Hours</h4>
              <div className="hours-list">
                <div className="hour-item">
                  <span className="day">Monday - Friday</span>
                  <span className="time">9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="hour-item">
                  <span className="day">Saturday</span>
                  <span className="time">10:00 AM - 4:00 PM PST</span>
                </div>
                <div className="hour-item">
                  <span className="day">Sunday</span>
                  <span className="time">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <div className="map-container">
            <div className="map-placeholder">
              <i className="fas fa-map"></i>
              <h4>Interactive Map</h4>
              <p>Our office location will be displayed here</p>
              <button className="view-map-btn">
                <i className="fas fa-external-link-alt"></i>
                View on Google Maps
              </button>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h3>Frequently Asked Questions</h3>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How quickly can you start working on our project?</h4>
              <p>We typically begin projects within 1-2 weeks of contract signing, depending on project complexity and current workload.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer ongoing support after project completion?</h4>
              <p>Yes, we provide various support packages including maintenance, updates, and 24/7 technical support options.</p>
            </div>
            <div className="faq-item">
              <h4>Can you work with our existing technology stack?</h4>
              <p>Absolutely! We're experienced with most modern technologies and can integrate with your existing systems seamlessly.</p>
            </div>
            <div className="faq-item">
              <h4>What industries do you specialize in?</h4>
              <p>We work across multiple industries including healthcare, finance, retail, manufacturing, and technology.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
