import React from 'react';
import { FaShieldAlt, FaBroom, FaTools, FaUserTie, FaCheckCircle } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaShieldAlt />,
      title: 'Security Services',
      items: [
        'Risk Assessment',
        'Executive Protection (PSO)',
        'Detective Services',
        'Parking Management & Traffic Control',
        'Drivers for Valet Parking',
        'Flexi Staffing & Payroll Management',
        'Man Power Outsourcing'
      ]
    },
    {
      icon: <FaBroom />,
      title: 'Facility Management',
      items: [
        'Housekeeping Services',
        'Apartments & Homes',
        'Hotels, Restaurants & Clubs',
        'Banks and ATMs',
        'Factories',
        'Government Establishments',
        'Commercial Establishments',
        'Corporate Offices',
        'Event Management'
      ]
    },
    {
      icon: <FaTools />,
      title: 'Infrastructure Services',
      items: [
        'Electronic Systems',
        'Roads',
        'Railways & Bridges',
        'Buildings',
        'Industry',
        'Power & Transmission',
        'Telecom',
        'Engineering Maintenance',
        'Interior & Exterior'
      ]
    }
  ];

  return (
    <section className="services section" id="services">
      <div className="container">
        <h2 className="section-title">
          <span className="logo-aarna">AARNA</span>{' '}
          <span className="logo-secure">Secure</span>{' '}
          <span className="logo-services">Services</span>{' '}
          Provide Various Services
        </h2>
        <div className="section-divider"></div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <ul className="service-list">
                {service.items.map((item, idx) => (
                  <li key={idx}>
                    <FaCheckCircle className="check-icon" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <p className="services-tagline">
            Perfect Partner for Security Services, Facility Management, Infra Services, 
            Manpower Consultancy And Outsourcing Works from Government & Private Organizations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
