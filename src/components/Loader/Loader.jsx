import React, { useEffect, useState } from 'react';
import './Loader.css';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      // Small timeout for smooth transition
      setTimeout(() => setLoading(false), 800);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  if (!loading) return null;

  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="loader-logo">
          <img src="https://inamigosfoundation.org.in/public/storage/settings/174421468011.jpg" alt="InAmigos Foundation" />
        </div>
        <div className="loader-spinner"></div>
        <p className="loader-text">InAmigos Foundation</p>
      </div>
    </div>
  );
}
