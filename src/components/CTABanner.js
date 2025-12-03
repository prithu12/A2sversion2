import React from 'react';
import './CTABanner.css';

export default function CTABanner() {
  return (
    <section className="cta-banner" aria-label="Contact call to action">
      <div className="container">
        <div className="content">
          <h2>Ready To Secure Your Premises?</h2>
          <p>Our experts design tailored guarding and surveillance solutions for businesses, residences, and campuses.</p>
          <div className="actions">
            <a href="#contact" className="btn primary">Contact Us</a>
            <a href="#services" className="btn ghost">Explore Services</a>
          </div>
        </div>
      </div>
    </section>
  );
}
