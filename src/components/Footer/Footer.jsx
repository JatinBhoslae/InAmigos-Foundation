import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const socialLinks = [
    { icon: <FaFacebookF />, url: 'https://www.facebook.com/109800320841732/posts/289306342891128/', label: 'Facebook' },
    { icon: <FaInstagram />, url: 'https://instagram.com/inamigos', label: 'Instagram' },
    { icon: <FaLinkedinIn />, url: 'https://www.linkedin.com/company/inamigos-foundation', label: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com/InamigosF', label: 'Twitter' },
    { icon: <FaYoutube />, url: 'https://youtube.com/@inamigosfoundation', label: 'YouTube' }
  ];

  const handleLinkClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }} className="footer-logo">
            <img src="https://inamigosfoundation.org.in/public/storage/settings/174421468011.jpg" alt="InAmigos Foundation Logo" />
            <div>
              <h3>InAmigos</h3>
              <p>Foundation</p>
            </div>
          </a>
          <p className="brand-description">
            A Section 8 registered non-profit organization licensed by the Central Government, dedicated to creating a compassionate, inclusive, and empowered society.
          </p>
          <div className="social-icons">
            {socialLinks.map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label={`Visit InAmigos Foundation on ${link.label}`}>
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-links-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}>About Us</a></li>
            <li><a href="#projects" onClick={(e) => { e.preventDefault(); handleLinkClick('projects'); }}>Our Projects</a></li>
            <li><a href="#impact" onClick={(e) => { e.preventDefault(); handleLinkClick('impact'); }}>Our Impact</a></li>
            <li><a href="#gallery" onClick={(e) => { e.preventDefault(); handleLinkClick('gallery'); }}>Media Gallery</a></li>
            <li><a href="#volunteer" onClick={(e) => { e.preventDefault(); handleLinkClick('volunteer'); }}>Join as Volunteer</a></li>
          </ul>
        </div>

        <div className="footer-registrations-col">
          <h4>Registrations</h4>
          <ul className="reg-list">
            <li>Section 8 Non-Profit</li>
            <li>80G &amp; 12A Certified</li>
            <li>CSR-1 Registered</li>
            <li>NITI Aayog Registered</li>
            <li>ISO 9001:2015 Certified</li>
          </ul>
        </div>

        <div className="footer-contact-col">
          <h4>Contact Details</h4>
          <ul className="contact-list">
            <li>
              <FaMapMarkerAlt className="c-icon" aria-hidden="true" />
              <span>Ward No. 5, Gram Post, Sipat Ujwal Nagar, Bilaspur, Chhattisgarh, 495555</span>
            </li>
            <li>
              <FaPhoneAlt className="c-icon" aria-hidden="true" />
              <a href="tel:+916267309902">+91 626 730 9902</a>
            </li>
            <li>
              <FaEnvelope className="c-icon" aria-hidden="true" />
              <div className="emails">
                <a href="mailto:support@inamigosfoundation.org.in">support@inamigosfoundation.org.in</a>
                <a href="mailto:inamigosfoundation@gmail.com">inamigosfoundation@gmail.com</a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {new Date().getFullYear()} InAmigos Foundation. All Rights Reserved.</p>
          <p className="developer-credit">
            Developed by Jatin Bhosale as part of the Web Development Internship Assignment.
          </p>
        </div>
      </div>
    </footer>
  );
}
