import React, { useState } from 'react';
import { FaEnvelope, FaUser, FaPhoneAlt, FaMapMarkerAlt, FaLink } from 'react-icons/fa';
import './Volunteer.css';

export default function Volunteer() {
  const volunteerProfiles = [
    {
      name: 'Faiz Khan',
      role: 'Volunteer Supervisor, Uttar Pradesh',
      image: 'https://inamigosfoundation.org.in/public/storage/volunteers/1738081237.jpg',
      email: 'kfaiz3662@gmail.com'
    },
    {
      name: 'Manavi Jaiswal',
      role: 'Junior Volunteer Associate',
      image: 'https://inamigosfoundation.org.in/public/storage/volunteers/1738127845.jpg',
      email: 'manavijaiswal67@gmail.com',
      linkedin: 'https://www.linkedin.com/in/manavi-jaiswal-07a7662bb'
    },
    {
      name: 'Akash',
      role: 'Volunteer Associate',
      image: 'https://inamigosfoundation.org.in/public/storage/volunteers/1738080678.jpg',
      email: 'jhfgjufv@gmail.com'
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', state: '', message: '' });
    }, 600);
  };

  return (
    <section className="volunteer-section" id="volunteer">
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Join Our Network</span>
          <h2 className="section-title">Become a Volunteer Today</h2>
          <p className="section-desc">Join hands with Mr. Govind Shukla and 200+ volunteers nationwide to construct a brighter future.</p>
        </div>

        <div className="volunteer-grid">
          {/* Volunteer Registration Form */}
          <div className="volunteer-form-box glass-card">
            <h3>Volunteer Application</h3>
            {submitted ? (
              <div className="success-msg">
                <h4>Thank you for applying!</h4>
                <p>Our volunteer onboarding supervisors will review your request and contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="v-form">
                <div className="input-group">
                  <span className="input-icon"><FaUser /></span>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <span className="input-icon"><FaEnvelope /></span>
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <span className="input-icon"><FaPhoneAlt /></span>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <span className="input-icon"><FaMapMarkerAlt /></span>
                  <input 
                    type="text" 
                    placeholder="State / Region" 
                    required 
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  />
                </div>

                <div className="input-group textarea-group">
                  <textarea 
                    placeholder="Why do you want to join InAmigos Foundation?" 
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary v-submit-btn">Submit Application</button>
              </form>
            )}
          </div>

          {/* Active Supervisor Profiles */}
          <div className="volunteer-profiles-box">
            <h3>Meet Our Active Supervisors</h3>
            <div className="profiles-stack">
              {volunteerProfiles.map((v, idx) => (
                <div key={idx} className="volunteer-profile-card glass-card">
                  <img src={v.image} alt={v.name} className="v-profile-img" />
                  <div className="v-profile-details">
                    <h4>{v.name}</h4>
                    <p className="v-role">{v.role}</p>
                    <div className="v-contact-icons">
                      <a href={`mailto:${v.email}`} title={`Email ${v.name}`}>
                        <FaEnvelope />
                      </a>
                      {v.linkedin && (
                        <a href={v.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn Profile">
                          <FaLink />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
