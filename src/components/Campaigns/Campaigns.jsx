import React from 'react';
import { useInView } from 'react-intersection-observer';
import {
  FaMapMarkerAlt,
  FaUsers,
  FaCalendarAlt,
  FaArrowRight
} from 'react-icons/fa';
import './Campaigns.css';

const campaignsData = [
  {
    image: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051466.jpg',
    project: 'Project BachpanShala',
    title: 'Digital Education Kits for Rural India',
    desc: 'Providing comprehensive classroom kits — including digital learning tablets, stationery, and study materials — to underprivileged children in government schools across Chhattisgarh and neighboring states.',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    tags: [
      { icon: <FaMapMarkerAlt />, label: 'Chhattisgarh' },
      { icon: <FaUsers />, label: '5,000+ Children' },
      { icon: <FaCalendarAlt />, label: 'Year-Round' }
    ]
  },
  {
    image: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg',
    project: 'Winter Drive',
    title: 'Winter Clothing & Blanket Distribution',
    desc: 'An annual seasonal campaign distributing warm blankets, jackets, and essential winterwear to homeless individuals, daily-wage workers, and families in rural communities during peak cold months.',
    status: 'seasonal',
    statusLabel: 'Seasonal',
    tags: [
      { icon: <FaMapMarkerAlt />, label: 'Multi-State' },
      { icon: <FaUsers />, label: 'Vulnerable Communities' },
      { icon: <FaCalendarAlt />, label: 'Nov – Feb' }
    ]
  },
  {
    image: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051438.jpg',
    project: 'Project Jeev',
    title: 'Stray Animal Rescue & Care',
    desc: 'Running round-the-clock street animal rescue operations, providing emergency veterinary care, daily feeding programs, and vaccination drives for injured and abandoned animals.',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    tags: [
      { icon: <FaMapMarkerAlt />, label: 'Pan-India' },
      { icon: <FaUsers />, label: 'Volunteer-Led' },
      { icon: <FaCalendarAlt />, label: '24/7 Operations' }
    ]
  },
  {
    image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738236201.jpg',
    project: 'Project Prakriti',
    title: 'Tree Plantation & Green Drives',
    desc: 'Community-led tree plantation initiatives across urban and rural areas, complemented by environmental awareness programs, clean-up drives, and sustainability workshops.',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    tags: [
      { icon: <FaMapMarkerAlt />, label: 'Multiple States' },
      { icon: <FaUsers />, label: 'Community-Led' },
      { icon: <FaCalendarAlt />, label: 'Year-Round' }
    ]
  },
  {
    image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738235638.jpg',
    project: 'Project Udaan',
    title: 'Women Skill Development & Empowerment',
    desc: 'Structured vocational training programs including sewing, digital literacy, financial management, and entrepreneurship workshops — designed to foster self-reliance among women.',
    status: 'permanent',
    statusLabel: 'Active',
    tags: [
      { icon: <FaMapMarkerAlt />, label: 'Chhattisgarh' },
      { icon: <FaUsers />, label: 'Women & Youth' },
      { icon: <FaCalendarAlt />, label: 'Ongoing' }
    ]
  },
  {
    image: 'https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg',
    project: 'Project Seva',
    title: 'Food & Essential Aid Distribution',
    desc: 'Immediate relief drives providing cooked meals, dry ration kits, hygiene supplies, and clothing to communities affected by poverty, natural disasters, and crisis situations.',
    status: 'permanent',
    statusLabel: 'Active',
    tags: [
      { icon: <FaMapMarkerAlt />, label: 'Pan-India' },
      { icon: <FaUsers />, label: '50,000+ Beneficiaries' },
      { icon: <FaCalendarAlt />, label: 'Crisis-Response' }
    ]
  }
];

export default function Campaigns() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.05
  });

  return (
    <section className="campaigns-section" id="campaigns" ref={ref}>
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Active Initiatives</span>
          <h2 className="section-title">Our Latest Campaigns</h2>
          <p className="section-desc">
            Explore the cornerstone projects driving InAmigos Foundation's mission to create lasting social impact across India.
          </p>
        </div>

        <div className="campaigns-grid">
          {campaignsData.map((campaign, idx) => (
            <div
              key={idx}
              className={`campaign-card ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
              {/* Visual Banner */}
              <div className="campaign-visual">
                <img src={campaign.image} alt={campaign.title} className="campaign-image" />

                <span className={`campaign-status ${campaign.status}`}>
                  {campaign.statusLabel}
                </span>
              </div>

              {/* Card Body */}
              <div className="campaign-body">
                <span className="campaign-project-name">{campaign.project}</span>
                <h3 className="campaign-title">{campaign.title}</h3>
                <p className="campaign-desc">{campaign.desc}</p>

                <div className="campaign-tags">
                  {campaign.tags.map((tag, tidx) => (
                    <span key={tidx} className="campaign-tag">
                      {tag.icon} {tag.label}
                    </span>
                  ))}
                </div>

                <a
                  href="https://inamigosfoundation.org.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="campaign-cta"
                >
                  Learn More <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
