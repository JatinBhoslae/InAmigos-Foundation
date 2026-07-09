import React from 'react';
import ReactCountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { FaGlobe, FaHandHoldingHeart, FaUsers, FaGift } from 'react-icons/fa';
import './Stats.css';

const CountUp = ReactCountUp.default || ReactCountUp;

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const statsData = [
    {
      icon: <FaGift />,
      number: 50000,
      suffix: '+',
      label: 'Beneficiaries Reached',
      desc: 'Receiving food, education, healthcare support, and resources.'
    },
    {
      icon: <FaUsers />,
      number: 200,
      suffix: '+',
      label: 'Active Volunteers',
      desc: 'Dedicated citizens conducting local campaigns and drives.'
    },
    {
      icon: <FaGlobe />,
      number: 28,
      suffix: '',
      label: 'States Covered',
      desc: 'Expanding our footprint to ensure uniform development support.'
    },
    {
      icon: <FaHandHoldingHeart />,
      number: 6,
      suffix: '',
      label: 'Key Initiatives',
      desc: 'Targeted projects delivering continuous aid and protection.'
    }
  ];

  return (
    <section className="stats-section" id="impact" ref={ref}>
      <div className="container">
        <div className="stats-header text-center">
          <span className="section-subtitle">Our Impact</span>
          <h2 className="section-title">Making a Real, Measurable Difference</h2>
          <p className="section-desc">Through collective action, our initiatives deliver sustainable community support across India.</p>
        </div>

        <div className="stats-grid">
          {statsData.map((stat, idx) => (
            <div key={idx} className="stat-card glass-card">
              <div className="stat-icon-wrapper">{stat.icon}</div>
              <div className="stat-number">
                <span>{inView ? <CountUp end={stat.number} duration={3} separator="," /> : '0'}</span>
                {stat.suffix}
              </div>
              <h4>{stat.label}</h4>
              <p>{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
