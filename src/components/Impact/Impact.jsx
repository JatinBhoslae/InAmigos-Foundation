import React from 'react';
import { useInView } from 'react-intersection-observer';
import { FaBookOpen, FaFemale, FaPaw, FaLeaf, FaGraduationCap, FaHandsHelping } from 'react-icons/fa';
import './Impact.css';

export default function Impact() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const timelineData = [
    {
      year: '2020',
      title: 'Foundation',
      desc: 'Founded on September 23, 2020, by Mr. Govind Shukla base in Chhattisgarh. Registered as a Section 8 non-profit organization.'
    },
    {
      year: '2021',
      title: 'Initiated Project Seva & BachpanShala',
      desc: 'Launched immediate food and clothing distribution drives during crises and established our primary educational frameworks.'
    },
    {
      year: '2022',
      title: 'ISO Certification & 80G/12A Approval',
      desc: 'Received IAF ISO 9001:2015 quality credentials and tax exemption benefits for our corporate and individual donors.'
    },
    {
      year: '2023',
      title: 'Project Udaan & CSR-1 Registration',
      desc: 'Registered under Ministry of Corporate Affairs for CSR operations. Launched vocational skills programs for women.'
    },
    {
      year: '2024 - Present',
      title: 'Expanding Footprint Across 28 States',
      desc: 'Reached 50,000+ beneficiaries across diverse Indian states. Growing active network of 200+ volunteer associates.'
    }
  ];

  const initiatives = [
    {
      icon: <FaBookOpen />,
      title: 'Education',
      percent: 85,
      desc: 'Delivers quality schooling systems (BachpanShala) to children, offering standard classroom kits.'
    },
    {
      icon: <FaFemale />,
      title: 'Women Empowerment',
      percent: 75,
      desc: 'Provides structured digital learning, sewing, and financial workshops (Udaan) to foster self-reliance.'
    },
    {
      icon: <FaPaw />,
      title: 'Animal Welfare',
      percent: 90,
      desc: 'Facilitates emergency street rescues, daily feeding programs, and medical vaccinations (Jeev).'
    },
    {
      icon: <FaLeaf />,
      title: 'Sustainability',
      percent: 80,
      desc: 'Runs tree plantation drives, environmental advocacy programs, and clean-up events (Prakriti).'
    },
    {
      icon: <FaGraduationCap />,
      title: 'Youth Development',
      percent: 70,
      desc: 'Hosts student leadership seminars, professional development workshops, and internship programs (Vikas).'
    },
    {
      icon: <FaHandsHelping />,
      title: 'Community Service',
      percent: 95,
      desc: 'Facilitates direct localized support, clothing distribution, and relief drives (Seva).'
    }
  ];

  return (
    <section className="impact-section" id="impact" ref={sectionRef}>
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">How We Work</span>
          <h2 className="section-title">Our Social Impact Roadmap</h2>
          <p className="section-desc">Track our developmental progress and see how our focused programs contribute directly to nation-building.</p>
        </div>

        {/* Dynamic Timeline Section */}
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {timelineData.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={idx} 
                className={`timeline-item ${isEven ? 'left' : 'right'} ${inView ? 'animate' : ''}`}
                style={{ transitionDelay: `${idx * 0.15}s` }}
              >
                <div className="timeline-badge">{item.year}</div>
                <div className="timeline-card-content glass-card">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Initiatives Progress Indicators */}
        <div className="impact-progress-section">
          <div className="text-center progress-header">
            <h3>Contribution Progress</h3>
            <p>Our commitment levels and operational distribution across key sectors.</p>
          </div>

          <div className="progress-grid">
            {initiatives.map((init, idx) => (
              <div key={idx} className="progress-card glass-card">
                <div className="progress-card-header">
                  <div className="progress-icon">{init.icon}</div>
                  <h4>{init.title}</h4>
                </div>
                <p className="progress-desc">{init.desc}</p>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill-label">
                    <span>Target Fulfillment</span>
                    <span>{init.percent}%</span>
                  </div>
                  <div className="bar-track">
                    <div 
                      className="bar-fill" 
                      style={{ width: inView ? `${init.percent}%` : '0%' }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
