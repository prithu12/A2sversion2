import React from 'react';
import Hero from '../components/Hero';
import WhyUs from '../components/WhyUs';
import Clients from '../components/Clients';
import SecurityShowcase from '../components/SecurityShowcase';
import AnimatedStats from '../components/AnimatedStats';
import CTABanner from '../components/CTABanner';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <SecurityShowcase />
      <AnimatedStats />
      <WhyUs />
      <Clients />
      <CTABanner />
    </div>
  );
};

export default Home;
