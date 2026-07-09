import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaHeart } from 'react-icons/fa';
import './Navbar.css';

const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Projects', target: 'projects' },
  { label: 'Impact', target: 'impact' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Volunteer', target: 'volunteer' },
  { label: 'FAQ', target: 'faq' },
  { label: 'Contact', target: 'contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section on scroll
      const scrollPosition = window.scrollY + 150;
      for (const link of navLinks) {
        const el = document.getElementById(link.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.target);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(target);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(target);
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="navbar-logo">
          <img src="https://inamigosfoundation.org.in/public/storage/settings/174421468011.jpg" alt="InAmigos Logo" />
          <div className="logo-text">
            <span className="brand-name">InAmigos</span>
            <span className="brand-sub">Foundation</span>
          </div>
        </a>

        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.target} className="nav-item">
                <a
                  href={`#${link.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.target);
                  }}
                  className={`nav-link ${activeSection === link.target ? 'active' : ''}`}
                >
                  {link.label}
                  {activeSection === link.target && <span className="active-underline" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a
            href="https://rzp.io/l/kWQ87HP"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary nav-donate-btn"
          >
            <FaHeart className="heart-icon" /> Donate Now
          </a>

          <button
            className="mobile-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.target} className="mobile-nav-item">
              <a
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.target);
                }}
                className={`mobile-nav-link ${activeSection === link.target ? 'active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mobile-nav-item">
            <a
              href="https://rzp.io/l/kWQ87HP"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mobile-donate-btn"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaHeart /> Donate Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
