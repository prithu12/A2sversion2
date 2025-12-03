import React from 'react';
import { FaStar, FaUserShield, FaHandshake, FaAward, FaClock, FaCheckCircle } from 'react-icons/fa';
import './WhyUs.css';

const WhyUs = () => {
  const features = [
    {
      icon: <FaAward />,
      title: 'Unparalleled Expertise',
      description: 'Decades of combined experience in the security industry with seasoned professionals.'
    },
    {
      icon: <FaHandshake />,
      title: 'Personalized Service',
      description: 'Custom-tailored solutions designed specifically for your environment and needs.'
    },
    {
      icon: <FaStar />,
      title: 'Proven Track Record',
      description: 'Successfully protecting clients against a wide range of threats with excellence.'
    },
    {
      icon: <FaClock />,
      title: '24/7 Support',
      description: 'Round-the-clock dedicated support team and continuous monitoring services.'
    },
    {
      icon: <FaUserShield />,
      title: 'Self Motivated Guards',
      description: 'Empowering guards with knowledge for professional and efficient task performance.'
    },
    {
      icon: <FaCheckCircle />,
      title: 'Transparency & Integrity',
      description: 'Building trust through honest communication and ethical practices.'
    }
  ];

  return (
    <section className="why-us section" id="why-us">
      <div className="container">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="section-divider"></div>

        <div className="why-us-grid">
          {features.map((feature, index) => (
            <div key={index} className="why-us-card">
              <div className="why-us-icon">{feature.icon}</div>
              <h3 className="why-us-title">{feature.title}</h3>
              <p className="why-us-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
