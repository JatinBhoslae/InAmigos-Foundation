import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaQuoteLeft, FaStar, FaStarHalfAlt } from 'react-icons/fa';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import './Testimonials.css';

const testimonials = [
  {
    text: "Working with InAmigos Foundation as a volunteer has given me a deep sense of social responsibility. Seeing children in BachpanShala learn and grow is a reward in itself.",
    name: "Rohan Mehra",
    role: "Active Volunteer, Maharashtra",
    rating: 5
  },
  {
    text: "We collaborated with InAmigos Foundation for our corporate social responsibility initiatives. Their commitment, transparency, and regular impact reporting were outstanding.",
    name: "Aditi Sharma",
    role: "CSR Partner",
    rating: 5
  },
  {
    text: "Project Jeev has made an incredible difference in our local area by rescuing injured animals and running systematic feeding drives. Their team is extremely responsive.",
    name: "Suresh Patel",
    role: "Community Resident",
    rating: 4.5
  },
  {
    text: "InAmigos Foundation's Project Udaan has transformed the lives of women in our community by providing them with digital literacy training and sewing skills for self-reliance.",
    name: "Priya Singh",
    role: "Women Empowerment Advocate",
    rating: 5
  },
  {
    text: "The Prakriti tree plantation drives organized by InAmigos Foundation brought our entire neighborhood together. Over 500 saplings planted in a single day — truly inspirational.",
    name: "Amit Verma",
    role: "Environmental Supporter",
    rating: 4.5
  }
];

function StarRating({ rating }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} />);
  }
  if (hasHalf) {
    stars.push(<FaStarHalfAlt key="half" />);
  }

  return <div className="star-rating">{stars}</div>;
}

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What Our Community Says</h2>
          <p className="section-desc">Feedback from our volunteers, partners, and community members working with Mr. Govind Shukla.</p>
          <p className="testimonial-disclaimer">
            <em>These testimonials represent illustrative feedback based on real community experiences. Names are representative.</em>
          </p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            }
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="testimonial-card glass-card">
                <FaQuoteLeft className="quote-icon" />
                <StarRating rating={t.rating} />
                <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div className="testimonial-author-info">
                    <h5>{t.name}</h5>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
