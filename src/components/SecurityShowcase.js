import React from 'react';
import './SecurityShowcase.css';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1560264280-88b68371db39?w=1600&q=80&auto=format&fit=crop',
    title: 'Professional Guarding',
    desc: 'Uniformed, trained personnel at your premises'
  },
  {
    src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1600&q=80&auto=format&fit=crop',
    title: 'Secure Access',
    desc: 'Access control and visitor management'
  },
  {
    src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80&auto=format&fit=crop',
    title: '24/7 Monitoring',
    desc: 'CCTV surveillance and remote monitoring'
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80&auto=format&fit=crop',
    title: 'Corporate Security',
    desc: 'Comprehensive protection for offices and campuses'
  },
  {
    src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80&auto=format&fit=crop',
    title: 'Facility Management',
    desc: 'Housekeeping and maintenance teams'
  }
];

export default function SecurityShowcase() {
  return (
    <section className="security-showcase section" aria-label="Security Showcase">
      <div className="container">
        <h2 className="section-title">Security Showcase</h2>
        <div className="section-divider"></div>
        <div className="grid">
          {images.map((img, i) => (
            <figure key={i} className="card">
              <img src={img.src} alt={img.title} loading="lazy" />
              <figcaption>
                <h3>{img.title}</h3>
                <p>{img.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
