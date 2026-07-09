import React from 'react';
import { useInView } from 'react-intersection-observer';
import {
  FaShieldAlt,
  FaFileAlt,
  FaCertificate,
  FaUniversity,
  FaGlobeAsia,
  FaCheckCircle,
  FaAward
} from 'react-icons/fa';
import './Achievements.css';

const certificationsData = [
  {
    icon: <FaUniversity />,
    badge: 'green',
    title: 'Section 8 Company',
    desc: 'Incorporated under the Companies Act, 2013 as a non-profit organization committed to social welfare and community development.',
    tag: 'Govt. Verified'
  },
  {
    icon: <FaFileAlt />,
    badge: 'blue',
    title: '80G & 12A Certified',
    desc: 'Registered under Section 80G and 12A of the Income Tax Act, enabling tax-deductible donations for all individual and corporate supporters.',
    tag: 'Tax Exempt'
  },
  {
    icon: <FaShieldAlt />,
    badge: 'gold',
    title: 'CSR-1 Registered',
    desc: 'Listed under Form CSR-1 by the Ministry of Corporate Affairs, eligible to receive Corporate Social Responsibility funding from major companies.',
    tag: 'MCA Registered'
  },
  {
    icon: <FaGlobeAsia />,
    badge: 'teal',
    title: 'NGO Darpan',
    desc: 'Enrolled on the NITI Aayog NGO Darpan portal, providing transparent governance data and enabling access to government grants.',
    tag: 'NITI Aayog'
  },
  {
    icon: <FaCertificate />,
    badge: 'purple',
    title: 'IAF ISO 9001:2015',
    desc: 'Internationally certified under the IAF ISO 9001:2015 standard for quality management systems, assuring operational excellence.',
    tag: 'International'
  },
  {
    icon: <FaAward />,
    badge: 'rose',
    title: 'Central Govt. Licensed',
    desc: 'Holds a valid Central Government License for conducting charitable and welfare operations across all states and union territories of India.',
    tag: 'Pan-India'
  }
];

export default function Achievements() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.05
  });

  return (
    <section className="achievements-section" id="achievements" ref={ref}>
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Credentials & Trust</span>
          <h2 className="section-title">Our Certifications & Registrations</h2>
          <p className="section-desc">
            InAmigos Foundation operates with full transparency and compliance, backed by government-verified credentials and international quality standards.
          </p>
        </div>

        <div className="achievements-grid">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className={`cert-card ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className={`cert-icon-badge ${cert.badge}`}>
                {cert.icon}
              </div>
              <h4 className="cert-title">{cert.title}</h4>
              <p className="cert-desc">{cert.desc}</p>
              <span className="cert-verified">
                <FaCheckCircle /> {cert.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
