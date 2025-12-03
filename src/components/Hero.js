import React, { useState, useEffect } from 'react';
import { FaShieldAlt, FaUserShield, FaBuilding, FaVideo, FaCog } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { icon: <FaShieldAlt />, title: '24/7 Security', text: 'Round-the-clock protection' },
    { icon: <FaUserShield />, title: 'Trained Guards', text: 'Expert professionals' },
    { icon: <FaBuilding />, title: 'Facility Management', text: 'Complete solutions' },
    { icon: <FaVideo />, title: 'Surveillance', text: 'Advanced monitoring' },
    { icon: <FaCog />, title: 'Customized Plans', text: 'Tailored to your needs' }
  ];

  return (
    <section className="hero-3d" id="home">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div 
          className="hero-parallax-layer layer-1"
          style={{ transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)` }}
        ></div>
        <div 
          className="hero-parallax-layer layer-2"
          style={{ transform: `translate(${mousePosition.x * 0.04}px, ${mousePosition.y * 0.04}px)` }}
        ></div>
        <div 
          className="hero-parallax-layer layer-3"
          style={{ transform: `translate(${mousePosition.x * 0.06}px, ${mousePosition.y * 0.06}px)` }}
        ></div>
      </div>

      <div className="container">
        <div className="hero-content-3d">
          <div className="hero-text-content">
            <h2 className="hero-subtitle-3d">YOUR SAFETY IS OUR PRIORITY</h2>
            <h1 className="hero-title-3d">
              Professional <span className="highlight">Security</span> Services
            </h1>
            <p className="hero-description-3d">
              Comprehensive security solutions for residential, commercial, and industrial needs with 24/7 protection and expert personnel
            </p>
            <div className="hero-buttons-3d">
              <button className="btn-3d btn-primary-3d" onClick={() => window.scrollTo({top: document.getElementById('services')?.offsetTop || 0, behavior: 'smooth'})}>
                <span>OUR SERVICES</span>
                <div className="btn-shine"></div>
              </button>
              <button className="btn-3d btn-secondary-3d" onClick={() => window.scrollTo({top: document.getElementById('contact')?.offsetTop || 0, behavior: 'smooth'})}>
                <span>CONTACT US</span>
              </button>
            </div>
          </div>

          <div className="hero-features-3d">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card-3d"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  transform: `translate(${mousePosition.x * 0.01 * (index + 1)}px, ${mousePosition.y * 0.01 * (index + 1)}px)`
                }}
              >
                <div className="feature-icon-3d">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
    </section>
  );
};

export default Hero;
