import React from 'react';
import './about.css';
// Import your factory image here
// import factoryImage from '../assets/factory-image.jpg';
import industry from '../../assets/indudtry.jpg'
const AboutUs = () => {
  return (
    <>
      <div id="about"></div>
      <section className="about-section" id="about">
        <div className="about-container">
          {/* Section Header */}
          <div className="about-header">
            <h2 className="about-title">About Us</h2>
            
          </div>

          {/* Main Content */}
          <div className="about-content">
            {/* Left Side - Text Content */}
            <div className="about-text-content">
              <div className="company-intro">
                <div className="intro-header">
                  <div className="company-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="company-name">Unique Glow</h3>
                </div>
                
                <p className="company-description">
                  At <span className="highlight">Unique Glow</span>, we specialize in creating high-quality, vibrant 
                  Bopp tapes that combine functionality with style. With a passion 
                  for innovation and a commitment to excellence, we design and 
                  manufacture a wide range of colorful tapes for packaging, decoration, 
                  safety markings, crafts, and industrial applications.
                </p>
              </div>

              {/* Key Features */}
              <div className="features-grid">
                <div className="feature-card quality">
                  <div className="feature-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="feature-title">Quality Assured</h4>
                  <p className="feature-desc">Premium materials and rigorous testing</p>
                </div>

                <div className="feature-card innovation">
                  <div className="feature-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="feature-title">Innovation</h4>
                  <p className="feature-desc">Cutting-edge manufacturing technology</p>
                </div>
              </div>

              {/* Company Stats */}
              <div className="company-stats">
                <div className="stat-item">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">100+</div>
                  <div className="stat-label">Products</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">1000+</div>
                  <div className="stat-label">Happy Clients</div>
                </div>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="about-image-content">
              <div className="image-container">
                <div className="image-wrapper">
                  {/* Replace 'factoryImage' with your imported image */}
                  <img 
                    src={industry} 
                    alt="Unique Glow Manufacturing Facility" 
                    className="factory-image"
                  />
                  {/* Replace with: <img src={factoryImage} alt="Unique Glow Manufacturing Facility" className="factory-image" /> */}
                  
                  <div className="image-overlay"></div>
                  
                  {/* Floating accent elements */}
                  <div className="accent-element accent-1">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  
                  <div className="accent-element accent-2">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;