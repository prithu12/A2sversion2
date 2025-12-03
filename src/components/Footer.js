import React from 'react';
import { 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaInstagram, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope 
} from 'react-icons/fa';
import './Footer.css';

const Footer = ({ onContactClick }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-column">
              <h3 className="footer-title">
                <span className="logo-aarna">AARNA</span>{' '}
                <span className="logo-secure">Secure</span>{' '}
                <span className="logo-services">Services</span>
              </h3>
              <p className="footer-description">
                Perfect Partner for Security Services, Facility Management, 
                Infra Services, Manpower Consultancy And Outsourcing Works 
                from Government & Private Organizations.
              </p>
              <div className="social-links">
                <a href="#facebook" aria-label="Facebook"><FaFacebook /></a>
                <a href="#twitter" aria-label="Twitter"><FaTwitter /></a>
                <a href="#linkedin" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="#instagram" aria-label="Instagram"><FaInstagram /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Our Services</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#why-us">Why Choose Us</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#clients">Our Clients</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-column">
              <h4 className="footer-heading">Our Services</h4>
              <ul className="footer-links">
                <li><a href="#services">Security Services</a></li>
                <li><a href="#services">Facility Management</a></li>
                <li><a href="#services">Infrastructure Services</a></li>
                <li><a href="#services">Manpower Outsourcing</a></li>
                <li><a href="#services">Housekeeping</a></li>
                <li><a href="#services">Event Management</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-column">
              <h4 className="footer-heading">Contact Us</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <p>New Delhi, India</p>
                </div>
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <p>+91 123 456 7890</p>
                </div>
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <p>info@a2sindia.in</p>
                </div>
              </div>
              <button className="footer-cta" onClick={onContactClick}>
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} AARNA Secure Services. All Rights Reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
