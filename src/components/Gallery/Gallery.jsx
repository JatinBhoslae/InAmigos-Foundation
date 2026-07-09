import React, { useState, useMemo } from 'react';
import { FaTimes, FaSearchPlus } from 'react-icons/fa';
import './Gallery.css';

const allImages = [
  { src: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg', title: 'Community Support', category: 'Seva' },
  { src: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051466.jpg', title: 'BachpanShala Classrooms', category: 'Education' },
  { src: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051449.jpg', title: 'Empowering Young Girls', category: 'Education' },
  { src: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051438.jpg', title: 'Animal Protection Campaign', category: 'Animal Welfare' },
  { src: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738235638.jpg', title: 'Udaan Women Training', category: 'Women Empowerment' },
  { src: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738236201.jpg', title: 'Prakriti Conservation Drive', category: 'Environment' }
];

const categories = ['All', 'Education', 'Women Empowerment', 'Animal Welfare', 'Environment', 'Seva'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return allImages;
    return allImages.filter(img => img.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Visual Showcase</span>
          <h2 className="section-title">Moments of Hope and Action</h2>
          <p className="section-desc">A visual log of our drives, workshops, campaigns, and relief work across various states.</p>
        </div>

        {/* Category Filter Pills */}
        <div className="gallery-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`gallery-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((img, idx) => (
            <div
              key={img.src}
              className="gallery-item"
              onClick={() => setActiveImage(img)}
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <img src={img.src} alt={img.title} loading="lazy" />
              <div className="gallery-hover-overlay">
                <FaSearchPlus className="zoom-icon" />
                <span>{img.title}</span>
                <span className="gallery-cat-tag">{img.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="lightbox-overlay" onClick={() => setActiveImage(null)}>
          <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close lightbox">
            <FaTimes />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={activeImage.src} alt={activeImage.title} />
            <div className="lightbox-caption">{activeImage.title}</div>
          </div>
        </div>
      )}
    </section>
  );
}
