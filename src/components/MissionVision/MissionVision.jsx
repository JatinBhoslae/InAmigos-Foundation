import React from 'react';
import { FaBullseye, FaEye } from 'react-icons/fa';
import './MissionVision.css';

export default function MissionVision() {
  return (
    <section className="mv-section">
      <div className="container mv-grid">
        <div className="mv-card glass-card">
          <div className="mv-icon-wrapper mission-color">
            <FaBullseye className="mv-icon" />
          </div>
          <h3>Our Mission</h3>
          <p>
            To deploy resource-efficient initiatives across India that offer structured education, clean water, immediate hunger relief, professional leadership skills, and animal welfare solutions. We aim to secure social equity by empowering marginalized communities to build independent futures.
          </p>
        </div>

        <div className="mv-card glass-card">
          <div className="mv-icon-wrapper vision-color">
            <FaEye className="mv-icon" />
          </div>
          <h3>Our Vision</h3>
          <p>
            We envision a self-sufficient, highly compassionate, and climate-conscious society where young minds thrive through equitable opportunities, children receive quality modern schooling, animals live with dignity, and sustainable social responsibility drives nation-building.
          </p>
        </div>
      </div>
    </section>
  );
}
