import React, { useState } from 'react';
import { FaTimes, FaExpand } from 'react-icons/fa';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Placeholder images - replace with actual image URLs
  const images = [
    { id: 1, title: 'Security Service 1', category: 'security' },
    { id: 2, title: 'Facility Management 1', category: 'facility' },
    { id: 3, title: 'Infrastructure 1', category: 'infra' },
    { id: 4, title: 'Security Service 2', category: 'security' },
    { id: 5, title: 'Facility Management 2', category: 'facility' },
    { id: 6, title: 'Infrastructure 2', category: 'infra' }
  ];

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <div className="section-divider"></div>

        <div className="gallery-grid">
          {images.map((image) => (
            <div key={image.id} className="gallery-item" onClick={() => openLightbox(image)}>
              <div className="gallery-image">
                <div className="gallery-placeholder">
                  <FaExpand className="gallery-icon" />
                  <p>{image.title}</p>
                </div>
              </div>
              <div className="gallery-overlay">
                <FaExpand className="expand-icon" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close">
            <FaTimes />
          </button>
          <div className="lightbox-content">
            <div className="lightbox-placeholder">
              <h3>{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
