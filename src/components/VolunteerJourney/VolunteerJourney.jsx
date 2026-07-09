import React from 'react';
import { useInView } from 'react-intersection-observer';
import {
  FaSearch,
  FaClipboardList,
  FaUserCheck,
  FaChalkboardTeacher,
  FaProjectDiagram,
  FaStar,
  FaArrowRight
} from 'react-icons/fa';
import './VolunteerJourney.css';

const journeySteps = [
  {
    icon: <FaSearch />,
    title: 'Discover',
    desc: 'Browse our active campaigns and choose an initiative that resonates with your passion.'
  },
  {
    icon: <FaClipboardList />,
    title: 'Apply',
    desc: 'Fill out a simple volunteer application form with your details and preferred area of work.'
  },
  {
    icon: <FaUserCheck />,
    title: 'Screening',
    desc: 'Our volunteer supervisors review your application and connect with you within 48 hours.'
  },
  {
    icon: <FaChalkboardTeacher />,
    title: 'Orientation',
    desc: 'Complete a brief orientation session about foundation values, goals, and safety protocols.'
  },
  {
    icon: <FaProjectDiagram />,
    title: 'Deployment',
    desc: 'Get assigned to a local or state-level project team and begin making a tangible impact.'
  },
  {
    icon: <FaStar />,
    title: 'Recognition',
    desc: 'Receive official certificates, recommendation letters, and social media recognition for your work.'
  }
];

export default function VolunteerJourney() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="journey-section" id="volunteer-journey" ref={ref}>
      <div className="container">
        <div className="text-center journey-header">
          <span className="section-subtitle">Your Path to Impact</span>
          <h2 className="section-title">The Volunteer Journey</h2>
          <p className="section-desc">
            From discovery to recognition — here is how you can become a valued member of the InAmigos Foundation volunteer network.
          </p>
        </div>

        <div className="journey-timeline-wrapper">
          <div className="journey-timeline-track">
            {journeySteps.map((step, idx) => (
              <div
                key={idx}
                className={`journey-step ${inView ? 'visible' : ''}`}
                style={{ transitionDelay: `${idx * 0.15}s` }}
              >
                <div className="journey-node">{idx + 1}</div>
                <div className="journey-step-content">
                  <div className="journey-step-icon">{step.icon}</div>
                  <h4 className="journey-step-title">{step.title}</h4>
                  <p className="journey-step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="journey-scroll-hint">
          Scroll to explore <FaArrowRight />
        </div>
      </div>
    </section>
  );
}
