import React from 'react';
import { motion } from 'framer-motion';
import './ProjectCard.css';

export default function ProjectCard({ image, icon, title, tag, desc, impact }) {
  return (
    <motion.div 
      className="project-card glass-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-image-box">
        <img src={image} alt={title} className="project-image" />
        <span className="project-tag">{tag}</span>
        <div className="project-icon-badge">{icon}</div>
      </div>
      
      <div className="project-body">
        <h4>{title}</h4>
        <p className="project-desc">{desc}</p>
        
        <div className="project-impact-box">
          <span className="impact-label">Social Impact:</span>
          <span className="impact-text">{impact}</span>
        </div>
        
        <a 
          href="https://rzp.io/l/kWQ87HP" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-outline project-btn"
        >
          Support Cause
        </a>
      </div>
    </motion.div>
  );
}
