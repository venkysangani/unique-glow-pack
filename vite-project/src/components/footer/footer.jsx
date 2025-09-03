import React from "react";
import {  Heart } from "lucide-react";
// Mail, Phone, MapPin, excluded icons for future use 
import "./footer.css";
import logo from "../../assets/small.png";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="copyright">
            <div className="footer-logo">
              <img src={logo} alt="Logo" />
            </div>
            <p>
              &copy; {currentYear} Unique Glow Pack Systems. All rights
              reserved.
            </p>
          </div>
          <div className="footer-credits">
            <p>
              Made with <Heart size={14} className="heart-icon" /> for quality
             
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// <div className="footer-content">
//         <div className="footer-container">

//           {/* Company Info Section */}
//           <div className="footer-section company-info">
//             <div className="footer-logo-section">
//               <img
//                 id="footer-logo"
//                 src="./assets/logo (2).png"
//                 alt="Unique Glow Pack Systems Logo"
//               />
//               <h3 className="company-name">Unique Glow Pack Systems</h3>
//             </div>
//             <p className="company-description">
//               Leading manufacturer of high-quality adhesive tapes and packaging solutions.
//               Committed to excellence and innovation in every product we deliver.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="footer-section">
//             <h4 className="footer-heading">Our Products</h4>
//             <ul className="footer-links">
//               <li><a href="#color-tapes">Color Tapes</a></li>
//               <li><a href="#clear-tapes">Clear Tapes</a></li>
//               <li><a href="#printing-tapes">Printing Tapes</a></li>
//               <li><a href="#industrial-tapes">Industrial Tapes</a></li>
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div className="footer-section">
//             <h4 className="footer-heading">Contact Us</h4>
//             <div className="contact-info">
//               <div className="contact-item">
//                 <Mail size={18} />
//                 <span>info@uniqueglowpack.com</span>
//               </div>
//               <div className="contact-item">
//                 <Phone size={18} />
//                 <span>+91 98765 43210</span>
//               </div>
//               <div className="contact-item">
//                 <MapPin size={18} />
//                 <span>Mumbai, Maharashtra, India</span>
//               </div>
//             </div>
//           </div>

//           {/* Business Hours */}
//           <div className="footer-section">
//             <h4 className="footer-heading">Business Hours</h4>
//             <div className="business-hours">
//               <div className="hours-item">
//                 <span className="day">Mon - Fri</span>
//                 <span className="time">9:00 AM - 6:00 PM</span>
//               </div>
//               <div className="hours-item">
//                 <span className="day">Saturday</span>
//                 <span className="time">9:00 AM - 2:00 PM</span>
//               </div>
//               <div className="hours-item">
//                 <span className="day">Sunday</span>
//                 <span className="time">Closed</span>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
