import React, { useEffect, useRef } from 'react';
import './Clients.css';

const Clients = () => {
  const scrollRef = useRef(null);

  const clients = [
    { name: 'Laser', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/laser.png' },
    { name: 'IMLY', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/imly.jpg' },
    { name: 'Kryfs', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/kryfs.png' },
    { name: 'Vivan Foods', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/vivan_foods_private_limited_logo.jpeg' },
    { name: 'Shivan Narresh', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/shivan-narresh.jpg' },
    { name: 'Leena Powertech', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/leena_powertech_engineers_logo.jpeg' },
    { name: 'Support Mart', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/support-mart-powered.jpg' },
    { name: 'Black Magic', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/black-magic.jpeg' },
    { name: 'Fashion Souk', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/fashion-souk.jpeg' },
    { name: 'JMV Hyundai', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/jmv-hyundai-logo.jpeg' },
    { name: 'Roseate', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/roseate.png' },
    { name: 'SRM University', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/srm-university-logo.jpg' },
    { name: 'Advance India', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/advance-india-logo.jpeg' },
    { name: 'GD Goenka', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/gd-goenka-logo.jpeg' },
    { name: 'Sundream', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/sundream-logo.jpg' },
    { name: 'Zorba', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/zorba-12.png' },
    { name: 'Ocean Network Express', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/ocean-network-express-logo.jpg' },
    { name: 'Laburnum', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/laburnum-logo.png' },
    { name: 'Cube8', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/cube8in_logo.jpeg' },
    { name: 'Nirvasa', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/nirvasa-logo.png' },
    { name: 'Kashish Developer', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/Kashish-Developer-logo.jpg' },
    { name: 'GTPL Hathway', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/gtpl-hathway-logo.png' },
    { name: 'Vishvas Foundation', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/Vishvas-Foundation.png' },
    { name: 'Shri Lal Bahadur Shastri', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/shri-lal-bahadur-shastri.png' },
    { name: 'Perfect Color', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/prefect-color-digital-print.jpeg' },
    { name: 'Sunrise', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/surnise-logo-new.png' },
    { name: 'Digital Solar', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/Digital-Solar-Logo-.png' },
    { name: 'TÜV Süd', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/TUV_Sud_logo.png' },
    { name: 'Halidon', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/halidon.png' },
    { name: 'Qutub', logo: 'https://a2sindia.in/wp-content/uploads/2024/07/qutub-logo.png' }
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 1;
    const scrollInterval = 30;

    const autoScroll = setInterval(() => {
      if (scrollContainer) {
        scrollAmount += scrollStep;
        scrollContainer.scrollLeft = scrollAmount;

        // Reset scroll when reaching the end
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
      }
    }, scrollInterval);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <section className="clients section" id="clients">
      <div className="container">
        <h2 className="section-title">Our Valued Partners</h2>
        <div className="section-divider"></div>

        <div className="clients-container">
          <div className="clients-scroll" ref={scrollRef}>
            <div className="clients-track">
              {/* Duplicate clients array for infinite scroll effect */}
              {[...clients, ...clients].map((client, index) => (
                <div key={index} className="client-card">
                  <div className="client-logo">
                    <img src={client.logo} alt={client.name} title={client.name} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
