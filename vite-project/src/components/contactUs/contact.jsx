import React from 'react';
import { Mail, Phone, MapPin, Clock, Globe, Users } from 'lucide-react';
import './contact.css';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        
        {/* Section Header */}
        <div className="contact-header">
          <h2 className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Connect with us to discuss your packaging needs. We're here to provide 
            the best Bopp tape solutions for your business.
          </p>
        </div>

        <div className="contact-content">
          
          {/* Left Side - Contact Information */}
          <div className="contact-info-section">
            <div className="contact-info-header">
              <h3 className="info-title">Contact Information</h3>
              <p className="info-subtitle">
                Reach out through any of these channels and we'll get back to you promptly.
              </p>
            </div>

            <div className="contact-details">
              
              {/* Email */}
              <div className="contact-item">
                <div className="contact-icon email-icon">
                  <Mail size={24} />
                </div>
                <div className="contact-text">
                  <h4 className="contact-label">Email Address</h4>
                  <p className="contact-value">uniqueglowpack22@gmail.com</p>
                  <span className="contact-description">Drop us a message anytime</span>
                </div>
              </div>

              {/* Phone */}
              <div className="contact-item">
                <div className="contact-icon phone-icon">
                  <Phone size={24} />
                </div>
                <div className="contact-text">
                  <h4 className="contact-label">Phone Number</h4>
                  <p className="contact-value">+91 9703064944</p>
                  <span className="contact-description">Call us during business hours</span>
                </div>
              </div>

              {/* Address */}
              <div className="contact-item">
                <div className="contact-icon location-icon">
                  <MapPin size={24} />
                </div>
                <div className="contact-text">
                  <h4 className="contact-label">Office Address</h4>
                  <p className="contact-value"> DR.B.R.A.Konaseema Dist,</p>
                  <p className="contact-value">P Gannavaram Mandal, Munganda,</p>
                  <p className="contact-value"> 533214, Andhra Pradesh, India</p>
                  <span className="contact-description">Visit us at our facility</span>
                </div>
              </div>

              {/* Business Hours */}
{/*               
              <div className="contact-item">
                <div className="contact-icon hours-icon">
                  <Clock size={24} />
                </div>
                <div className="contact-text">
                  <h4 className="contact-label">Business Hours</h4>
                  <p className="contact-value">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="contact-value">Saturday: 9:00 AM - 2:00 PM</p>
                  <span className="contact-description">Sunday: Closed</span>
                </div>
              </div> */}

            </div>

            {/* Additional Info Cards 
            <div className="additional-info">
              <div className="info-card">
                <Users size={20} />
                <span>Trusted by 500+ Businesses</span>
              </div>
              <div className="info-card">
                <Globe size={20} />
                <span>Serving Pan-India</span>
              </div>
            </div>
*/}
          </div>

          {/* Right Side - Google Map */}
          <div className="contact-map-section">
            <div className="map-container">
              <div className="map-header">
                <h3 className="map-title">Visit Our Location</h3>
                <p className="map-subtitle">Find us easily with this interactive map</p>
              </div>
              
              <div className="map-wrapper">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2952.302793952545!2d81.9226716!3d16.5988558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37ef0fdd6b89eb%3A0x748770441bc083e3!2sUnique%20Glow%20Pack%20Systems!5e1!3m2!1sen!2sin!4v1756457325161!5m2!1sen!2sin"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Unique Glow Pack Systems Location"
                  className="google-map"
                ></iframe>
                
                <div className="map-overlay">
                  <div className="location-badge">
                    <MapPin size={16} />
                    <span>Unique Glow Pack Systems</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;