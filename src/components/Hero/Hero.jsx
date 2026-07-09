import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ReactCountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { FaChevronRight } from 'react-icons/fa';
import './Hero.css';

const CountUp = ReactCountUp.default || ReactCountUp;

export default function Hero() {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yVisual = useTransform(scrollY, [0, 1000], [0, 150]);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="hero-section" id="home">
      {/* Background visual illustration using abstract CSS styling with parallax */}
      <motion.div className="hero-mesh-overlay" style={{ y: yBg }} />
      
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">Section 8 Non-Profit Organization</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-title"
          >
            Nurturing Young Minds, <br />
            <span className="gradient-text">Serving Humanity</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-subtitle"
          >
            InAmigos Foundation is dedicated to bringing positive social change through quality education, nutrition, animal welfare, environmental conservation, and women empowerment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-btn-group"
          >
            <a
              href="https://forms.gle/AB4c1hLaDDmtrKGU7"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Become Volunteer <FaChevronRight />
            </a>
            <button
              onClick={() => handleNavClick('projects')}
              className="btn btn-outline"
            >
              Explore Projects
            </button>
          </motion.div>
        </div>

        {/* Hero Illustrative Floating Card Stack */}
        <motion.div className="hero-visual" ref={ref} style={{ y: yVisual }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hero-main-card glass-card"
          >
            <img 
              src="https://inamigosfoundation.org.in/public/storage/slideshow/1738235951.jpg" 
              alt="Underprivileged Children Education" 
              className="hero-image"
            />
            <div className="hero-card-overlay">
              <h4>BachpanShala Initiative</h4>
              <p>Delivering high-quality learning systems to children in underserved regions.</p>
            </div>
          </motion.div>

          {/* Floating counter cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="floating-card count-card-1 glass-card"
          >
            <div className="card-counter">
              <span>{inView ? <CountUp end={50000} duration={3.5} separator="," /> : '0'}</span>+
            </div>
            <p>Beneficiaries Reached</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="floating-card count-card-2 glass-card"
          >
            <div className="card-counter">
              <span>{inView ? <CountUp end={28} duration={3} /> : '0'}</span>
            </div>
            <p>States Reached</p>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Wave Divider */}
      <div className="wave-container">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60C240 15 480 15 720 60C960 105 1200 105 1440 60V120H0V60Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}
