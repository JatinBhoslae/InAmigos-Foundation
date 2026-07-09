import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaUser, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-container">
        <div className="text-center section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">We'd Love To Hear From You</h2>
          <p className="section-desc">Connect with Mr. Govind Shukla's team at InAmigos Foundation to support, collaborate, or query.</p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Panel */}
          <div className="contact-info-panel glass-card">
            <h3>Contact Information</h3>
            <p className="panel-desc">Reach out directly to our headquarters in Bilaspur, Chhattisgarh.</p>

            <ul className="info-list">
              <li>
                <div className="info-icon-box"><FaMapMarkerAlt /></div>
                <div>
                  <h5>Office Address</h5>
                  <p>Ward No. 5, Gram Post, Sipat Ujwal Nagar, Bilaspur, Chhattisgarh, India. PIN: 495555</p>
                </div>
              </li>

              <li>
                <div className="info-icon-box"><FaPhoneAlt /></div>
                <div>
                  <h5>Call Us Directly</h5>
                  <p>+91 626 730 9902</p>
                </div>
              </li>

              <li>
                <div className="info-icon-box"><FaEnvelope /></div>
                <div>
                  <h5>Email Inquiries</h5>
                  <p>support@inamigosfoundation.org.in</p>
                  <p>inamigosfoundation@gmail.com</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Form Panel */}
          <div className="contact-form-panel glass-card">
            <h3>Send Us a Message</h3>
            {submitted ? (
              <div className="success-msg">
                <h4>Message Sent Successfully!</h4>
                <p>We appreciate you reaching out. Our support coordinators will reply to your email shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="c-form">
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
                  <span className="input-icon"><FaPaperPlane /></span>
                  <input 
                    type="text" 
                    placeholder="Subject" 
                    required 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="input-group textarea-group">
                  <textarea 
                    placeholder="Write your message here..." 
                    required
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-secondary contact-submit-btn">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
