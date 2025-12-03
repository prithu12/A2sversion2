import React from 'react';
import Services from '../components/Services';
import './ServicesPage.css';

const ServicesPage = () => {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-overlay"></div>
        <div className="container">
          <div className="services-hero-content">
            <h1 className="services-hero-title">Our Services</h1>
            <p className="services-hero-subtitle">
              Comprehensive Solutions for Security, Facility Management & Infrastructure
            </p>
          </div>
        </div>
      </section>

      {/* Services Component */}
      <Services />

      {/* Additional Info Section */}
      <section className="services-info section">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <h3 className="info-title">Outsource Manpower Management</h3>
              <p className="info-text">
                We design models for professional management of manpower and undertake functions 
                that clients may desire to source out. Our services include payment of salaries, 
                documentation, statutory compliances, deployment, and welfare measures.
              </p>
            </div>
            <div className="info-card">
              <h3 className="info-title">Customized Solutions</h3>
              <p className="info-text">
                We understand that every organization has unique needs. That's why we offer 
                customized service packages tailored to your specific requirements, ensuring 
                maximum effectiveness and efficiency.
              </p>
            </div>
            <div className="info-card">
              <h3 className="info-title">Trained Professionals</h3>
              <p className="info-text">
                All our personnel undergo rigorous training programs and background verification. 
                We ensure that our team is equipped with the knowledge and skills to perform 
                their duties with professionalism and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
