import React from 'react';
import { FaHeart, FaShieldAlt, FaEye, FaRocket, FaHandHoldingHeart, FaAward, FaCheckCircle, FaChartLine, FaUsers, FaSearch, FaGraduationCap } from 'react-icons/fa';
import './Values.css';

export default function Values() {
  const coreValues = [
    {
      icon: <FaHeart />,
      title: 'Compassion',
      desc: 'Approaching every challenge with empathy, offering support to people and animals in need.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Integrity',
      desc: 'Adhering to high ethical principles and taking responsibility for every project we run.'
    },
    {
      icon: <FaEye />,
      title: 'Transparency',
      desc: 'Providing open documentation, audits, and real-time updates of all donations received.'
    },
    {
      icon: <FaUsers />,
      title: 'Empowerment',
      desc: 'Providing marginalized sectors with resources, vocational skills, and support.'
    },
    {
      icon: <FaRocket />,
      title: 'Innovation',
      desc: 'Deploying resource-efficient, modern solutions to resolve old community challenges.'
    },
    {
      icon: <FaHandHoldingHeart />,
      title: 'Community Service',
      desc: 'Engaging citizens, youths, and professionals in purposeful nation-building.'
    }
  ];

  const whyChoose = [
    {
      icon: <FaCheckCircle />,
      title: 'Verified NGO',
      desc: 'Section 8 organization with 12A/80G tax exemptions and CSR-1 registration.'
    },
    {
      icon: <FaChartLine />,
      title: 'Community Impact',
      desc: 'Successfully reached 50,000+ beneficiaries across diverse Indian states.'
    },
    {
      icon: <FaUsers />,
      title: 'Volunteer Network',
      desc: 'Active, growing network of 200+ dedicated volunteers across 28 states.'
    },
    {
      icon: <FaSearch />,
      title: 'Operational Transparency',
      desc: 'NITI Aayog registered with strict quality audits and ISO certifications.'
    },
    {
      icon: <FaGraduationCap />,
      title: 'Skill Development',
      desc: 'Providing practical leadership training, internships, and skill development.'
    },
    {
      icon: <FaAward />,
      title: 'National Recognition',
      desc: 'Credible collaborations with official platforms and community bodies.'
    }
  ];

  return (
    <section className="values-section">
      {/* Core Values */}
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Our Core Principles</span>
          <h2 className="section-title">Values That Define Our Mission</h2>
          <p className="section-desc">Our actions are guided by key principles that prioritize ethical responsibility, quality of service, and direct social impact.</p>
        </div>

        <div className="values-grid">
          {coreValues.map((value, idx) => (
            <div key={idx} className="value-card glass-card">
              <div className="value-icon">{value.icon}</div>
              <h4>{value.title}</h4>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose InAmigos */}
      <div className="why-choose-wrapper">
        <div className="container">
          <div className="text-center section-header">
            <span className="section-subtitle">Why InAmigos Foundation</span>
            <h2 className="section-title">A Credible Partner for Real Impact</h2>
            <p className="section-desc">We deliver verified, transparent, and structured social impact across all communities.</p>
          </div>

          <div className="why-grid">
            {whyChoose.map((feature, idx) => (
              <div key={idx} className="why-card glass-card">
                <div className="why-icon-box">{feature.icon}</div>
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
