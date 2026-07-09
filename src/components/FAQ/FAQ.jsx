import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './FAQ.css';

export default function FAQ() {
  const faqs = [
    {
      question: "Is InAmigos Foundation a government-approved organization?",
      answer: "Yes, InAmigos Foundation is a licensed Section 8 non-profit organization registered under the Central Government of India. We are also registered with NITI Aayog (Darpan) and hold an IAF ISO 9001:2015 quality management certification."
    },
    {
      question: "Are my donations tax-exempt?",
      answer: "Yes, all donations made to InAmigos Foundation qualify for tax deductions under Section 80G and Section 12A of the Income Tax Act. A verified tax exemption receipt is issued to all contributors."
    },
    {
      question: "Can corporations partner for CSR initiatives?",
      answer: "Yes, InAmigos Foundation holds an active CSR-1 registration under the Ministry of Corporate Affairs, enabling us to collaborate on Corporate Social Responsibility projects. We provide audited reports and impact certificates."
    },
    {
      question: "What are the primary operational focus areas?",
      answer: "Our operations focus on six key initiatives: Seva (Crisis Relief/Nutrition), BachpanShala (Underserved Education), Jeev (Animal Welfare), Udaan (Women Empowerment), Prakriti (Environmental Conservation), and Vikas (Youth Skill Development)."
    },
    {
      question: "How are donations utilized?",
      answer: "All funds raised are allocated directly to our active projects across India, supporting direct field expenses like school supplies, animal feed, medical treatments, vocational training, and food distribution. Audit reports are prepared systematically."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container faq-container">
        <div className="text-center section-header">
          <span className="section-subtitle">FAQ</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">Find answers to common questions about our certifications, transparency, and donation policies.</p>
        </div>

        <div className="faq-accordion-box">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div key={idx} className={`faq-card glass-card ${isOpen ? 'active' : ''}`} onClick={() => toggleAccordion(idx)}>
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  <span className="faq-icon-box">
                    <FaChevronDown className="faq-chevron" />
                  </span>
                </div>
                <div className="faq-answer-wrapper" style={{ height: isOpen ? 'auto' : 0, overflow: 'hidden' }}>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
