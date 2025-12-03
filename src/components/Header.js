import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Header.css';

const Header = ({ onContactClick, currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigation = (page, sectionId = null) => {
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
      if (sectionId) {
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <a href="tel:+911234567890" className="contact-item">
                <FaPhone /> +91 123 456 7890
              </a>
              <a href="mailto:info@a2sindia.in" className="contact-item">
                <FaEnvelope /> info@a2sindia.in
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <img src="/logo.png" alt="Aarna Secure Services" className="logo-img" />
              <h1>
                <span className="logo-aarna">AARNA</span>
                <span className="logo-secure">Secure</span>
                <span className="logo-services">Services</span>
              </h1>
            </div>

            <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
              <ul className="nav-list">
                <li>
                  <a 
                    href="#home" 
                    className={currentPage === 'home' ? 'active' : ''} 
                    onClick={(e) => { e.preventDefault(); handleNavigation('home'); }}
                  >
                    HOME
                  </a>
                </li>
                <li>
                  <a 
                    href="#about" 
                    className={currentPage === 'about' ? 'active' : ''} 
                    onClick={(e) => { e.preventDefault(); handleNavigation('about'); }}
                  >
                    ABOUT US
                  </a>
                </li>
                <li>
                  <a 
                    href="#services" 
                    className={currentPage === 'services' ? 'active' : ''} 
                    onClick={(e) => { e.preventDefault(); handleNavigation('services'); }}
                  >
                    SERVICES
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact" 
                    onClick={(e) => { e.preventDefault(); onContactClick(); setIsMobileMenuOpen(false); }}
                  >
                    CONTACT
                  </a>
                </li>
              </ul>
            </nav>

            <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
