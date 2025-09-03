import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Package, Palette, Eye, Printer, Wrench } from 'lucide-react';
import './Inquiry.css';

// Import company logo
import companyLogo from '../../assets/small.png';

const Inquiry = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // IMPORTANT: Replace this with your actual Web3Forms access key
    const accessKey = "3ec2bbfe-4abd-4643-8a3e-c4535b49cdc9";
    
    const formDataToSubmit = new FormData();
    formDataToSubmit.append("access_key", accessKey);
    formDataToSubmit.append("name", formData.name);
    formDataToSubmit.append("email", formData.email);
    formDataToSubmit.append("contact", formData.contact);
    formDataToSubmit.append("requirements", formData.requirements);
    formDataToSubmit.append("inquiry_type", "General Product Inquiry");
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSubmit
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Your inquiry has been submitted successfully!' });
        setFormData({
          name: '',
          email: '',
          contact: '',
          requirements: ''
        });
      } else {
        setSubmitStatus({ type: 'error', message: result.message || 'An unexpected error occurred.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
      // Clear status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const tapeCategories = [
    {
      icon: <Palette size={24} />,
      title: "Color Tapes",
      description: "Available in various vibrant colors for different applications",
      status: "available"
    },
    {
      icon: <Eye size={24} />,
      title: "Clear Tapes",
      description: "Transparent clear tapes for seamless applications",
      status: "available"
    },
    {
      icon: <Printer size={24} />,
      title: "Printing Tapes",
      description: "High-quality printable tapes for labeling and branding",
      status: "available"
    },
    {
      icon: <Wrench size={24} />,
      title: "Specialized/Customize Tapes",
      description: "Custom solutions tailored to your specific requirements",
      status: "coming_soon"
    }
  ];

  return (
    <div className="inquiry-container" id="inquiry"> 
      <div className="inquiry-wrapper" id="contact">
        
        {/* Left Side - Form */}
        <div className="inquiry-form-section">
          <div className="form-header">
            <div className="company-branding">
              <img src={companyLogo} alt="Company Logo" className="inquiry-logo" />
              <h2 className="inquiry-title">Product Inquiry</h2>
            </div>
            <p className="inquiry-subtitle">
              Get in touch with us for all your tape requirements. We're here to help you find the perfect solution.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="inquiry-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact" className="form-label">
                Contact Number
              </label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your contact number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="requirements" className="form-label">
                Your Requirements
              </label>
              <textarea
                id="requirements"
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Please describe your tape requirements, quantities, specifications, or any questions you have..."
                rows="4"
              />
            </div>

            {submitStatus && (
              <div className={`status-message ${submitStatus.type}`}>
                {submitStatus.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <button 
              type="submit" 
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="loading-spinner"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Inquiry</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side - Product Categories */}
        <div className="inquiry-display-section">
          <div className="display-header">
            <Package size={32} className="display-icon" />
            <h3 className="display-title">Our Product Range</h3>
            <p className="display-subtitle">
              Explore our comprehensive collection of Bopp tape manufacturer
            </p>
          </div>

          <div className="categories-container">
            {tapeCategories.map((category, index) => (
              <div key={index} className={`category-card ${category.status}`}>
                <div className="category-icon">
                  {category.icon}
                </div>
                <div className="category-content">
                  <h4 className="category-title">{category.title}</h4>
                  <p className="category-description">{category.description}</p>
                  {category.status === 'coming_soon' && (
                    <span className="coming-soon-badge">Coming Soon</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="contact-info">
            {/* <div className="contact-card">
              <h5>Need Immediate Assistance?</h5>
              <p>Our team is ready to help you with personalized recommendations and technical support.</p>
              <div className="contact-methods">
                <span>📧 contact@uiqueglow.com</span>
                <span>📞 +91 -98765-43210</span>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inquiry;