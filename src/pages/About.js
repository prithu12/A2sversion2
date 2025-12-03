import React from 'react';
import { FaCheckCircle, FaShieldAlt, FaUsers, FaAward, FaHandshake, FaGlobe } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaUsers />, number: '500+', label: 'Trained Professionals' },
    { icon: <FaShieldAlt />, number: '1000+', label: 'Security Personnel' },
    { icon: <FaAward />, number: '15+', label: 'Years Experience' },
    { icon: <FaGlobe />, number: '200+', label: 'Happy Clients' }
  ];

  const values = [
    {
      icon: <FaShieldAlt />,
      title: 'Security First',
      description: 'Your safety and security are our top priorities in every service we provide.'
    },
    {
      icon: <FaHandshake />,
      title: 'Commitment',
      description: 'We are committed to delivering excellence and building long-term relationships.'
    },
    {
      icon: <FaAward />,
      title: 'Quality Service',
      description: 'Maintaining the highest standards of service quality in all our operations.'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Us</h1>
            <p className="about-hero-subtitle">
              Leading Provider of Security, Facility Management & Infrastructure Services
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="about-overview section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2 className="section-title" style={{ textAlign: 'left' }}>
                Welcome to <span className="logo-aarna">AARNA</span>{' '}
                <span className="logo-secure">Secure</span>{' '}
                <span className="logo-services">Services</span>
              </h2>
              <div className="section-divider" style={{ marginLeft: 0 }}></div>
              <p className="about-text">
                AARNA Secure Services is a leading provider of comprehensive security solutions, 
                facility management, and infrastructure services. With over 15 years of experience 
                in the industry, we have established ourselves as a trusted partner for both 
                government and private organizations.
              </p>
              <p className="about-text">
                Our commitment to excellence, combined with our team of highly trained professionals, 
                ensures that we deliver world-class services tailored to meet the unique needs of 
                each client. We pride ourselves on our ability to provide innovative solutions 
                that address the evolving security and facility management challenges of today's world.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>ISO Certified Company</span>
                </div>
                <div className="about-feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>24/7 Support Available</span>
                </div>
                <div className="about-feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>Experienced Team</span>
                </div>
                <div className="about-feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>Customized Solutions</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="about-placeholder">
                <FaShieldAlt className="placeholder-icon" />
                <p>Excellence in Security</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <h3 className="mission-title">Our Mission</h3>
              <p className="mission-text">
                To provide superior security, facility management, and infrastructure services 
                that exceed client expectations while maintaining the highest standards of 
                professionalism, integrity, and reliability. We aim to be the preferred choice 
                for organizations seeking comprehensive solutions that ensure safety, efficiency, 
                and peace of mind.
              </p>
            </div>
            <div className="mission-card">
              <h3 className="mission-title">Our Vision</h3>
              <p className="mission-text">
                To be recognized as India's most trusted and innovative provider of integrated 
                security and facility management solutions. We envision a future where our 
                services set industry benchmarks and contribute to building safer, more efficient, 
                and sustainable communities across the nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-values section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="section-divider"></div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Work With Us?</h2>
            <p className="cta-text">
              Let's discuss how we can help secure and manage your facilities with our expert services.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary">Contact Us</a>
              <a href="#services" className="btn btn-secondary">View Services</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
