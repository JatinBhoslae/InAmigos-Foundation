import React from 'react';
import { FaCertificate, FaShieldAlt, FaUsers, FaGlobe } from 'react-icons/fa';
import './About.css';

export default function About() {
  const highlights = [
    {
      icon: <FaShieldAlt />,
      title: 'Licensed Non-Profit',
      desc: 'Section 8 organization licensed by the Central Government of India, base in Chhattisgarh.'
    },
    {
      icon: <FaCertificate />,
      title: 'Tax Exemption & CSR',
      desc: 'Holds active 80G & 12A certifications and CSR-1 registration for corporate contributions.'
    },
    {
      icon: <FaUsers />,
      title: 'Professional Integrity',
      desc: 'NITI Aayog registered and IAF ISO 9001:2015 certified for standardized service delivery.'
    },
    {
      icon: <FaGlobe />,
      title: 'Holistic Development',
      desc: 'Targeted programs addressing education, animal welfare, conservation, and skill building.'
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-image-container">
            <img 
              src="https://inamigosfoundation.org.in/public/storage/settings/1738236437.jpg" 
              alt="InAmigos Foundation Team" 
              className="about-image"
            />
            <div className="about-visual-badge glass-card">
              <h3>5+</h3>
              <p>Years of Social Impact</p>
            </div>
          </div>
        </div>

        <div className="about-content">
          <span className="section-subtitle">Get To Know Us</span>
          <h2 className="section-title">Driving Lasting Change through Dedicated Social Responsibility</h2>
          
          <p className="about-text">
            Founded on <strong>September 23, 2020</strong>, by <strong>Mr. Govind Shukla (Founder & CEO)</strong>, InAmigos Foundation operates as a licensed Section 8 non-profit organization. We work in close partnership with corporate entities, local communities, and government networks to solve critical development problems across India.
          </p>

          <p className="about-text">
            Our operational framework guarantees absolute transparency and accountability. With certifications including 12A, 80G, CSR-1, NITI Aayog, and IAF ISO 9001:2015, we provide structured, audited channels for individuals and corporations seeking to make a real difference.
          </p>

          <div className="highlights-grid">
            {highlights.map((h, idx) => (
              <div key={idx} className="highlight-item">
                <div className="highlight-icon">{h.icon}</div>
                <div>
                  <h5>{h.title}</h5>
                  <p>{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
