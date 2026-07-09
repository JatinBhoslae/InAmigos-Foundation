import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="not-found-container">
        <div className="not-found-icon">
          <FaExclamationTriangle />
        </div>
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Page Not Found</h2>
        <p className="not-found-desc">
          The page you are looking for does not exist or has been moved.
          Let us take you back to the InAmigos Foundation homepage.
        </p>
        <Link to="/" className="btn btn-primary not-found-btn">
          <FaHome /> Back to Home
        </Link>
      </div>
    </section>
  );
}
