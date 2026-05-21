import { Link } from 'react-router-dom';
import './Testimonials.css';

const WHATSAPP = 'https://wa.me/91XXXXXXXXXX?text=Hi%20Swati%2C%20I%20would%20like%20to%20book%20a%20consultation.';

const testimonials = [
  { name: 'Priya S.', location: 'Mumbai', stars: 5, service: 'Tarot Reading', text: 'Swati\'s tarot reading was incredibly accurate. She gave me the clarity I needed about my career change. Her guidance was warm, compassionate, and spot on! I felt heard and understood in a way I never expected.' },
  { name: 'Rahul M.', location: 'Delhi', stars: 5, service: 'Vedic Astrology', text: 'I was skeptical at first but after my astrology session with Swati, I was blown away. She described my situation perfectly without me telling her anything. The predictions she made are coming true one by one.' },
  { name: 'Ananya K.', location: 'Bangalore', stars: 5, service: 'Relationship Compatibility', text: 'The relationship reading I got helped me understand my partner better. Swati is gentle, accurate, and truly cares about your wellbeing. I feel so much more confident in my relationship now.' },
  { name: 'Deepak T.', location: 'Pune', stars: 5, service: 'Career Guidance', text: 'I was stuck in my career for 2 years and didn\'t know what to do. Swati\'s session gave me a clear roadmap. I made the career switch she suggested and it was the best decision of my life.' },
  { name: 'Sneha R.', location: 'Chennai', stars: 5, service: 'Monthly Forecast', text: 'I\'ve been taking monthly forecasts from Swati for 6 months now and the accuracy is just unbelievable. She predicted my job offer, my health issue, and even a family conflict — all before they happened.' },
  { name: 'Arjun P.', location: 'Hyderabad', stars: 5, service: 'Spiritual Healing', text: 'The spiritual healing session was transformative. I was going through a very dark period and Swati\'s guidance helped me reconnect with myself. I felt lighter and more hopeful after just one session.' },
  { name: 'Meera V.', location: 'Kolkata', stars: 5, service: 'Marriage Consultation', text: 'We consulted Swati before our wedding for kundli matching and marriage timing. She was thorough, honest, and explained everything clearly. We are happily married now and forever grateful.' },
  { name: 'Vivek N.', location: 'Ahmedabad', stars: 5, service: 'Numerology', text: 'The numerology reading opened my eyes to patterns I had been ignoring in my life. Swati helped me understand my life path number in a way that made complete sense of my past decisions.' },
  { name: 'Kavita B.', location: 'Jaipur', stars: 5, service: 'Yes/No Tarot', text: 'Quick, clear, and accurate. I had a very specific question about a business opportunity and Swati\'s yes/no reading gave me the confidence to go ahead. Best ₹500 I ever spent!' },
];

export default function Testimonials() {
  return (
    <main className="testimonials-page">
      <section className="testimonials-hero">
        <div className="testimonials-hero__bg" />
        <div className="container testimonials-hero__content">
          <div className="badge">Client Stories</div>
          <h1 className="testimonials-hero__title">What Clients Say</h1>
          <p className="testimonials-hero__subtitle">
            Real experiences from people who found clarity, confidence, and peace through their readings.
          </p>
          <div className="testimonials-stats">
            <div className="t-stat"><span className="t-stat__value">1000+</span><span className="t-stat__label">Happy Clients</span></div>
            <div className="t-stat"><span className="t-stat__value">4.9★</span><span className="t-stat__label">Average Rating</span></div>
            <div className="t-stat"><span className="t-stat__value">5000+</span><span className="t-stat__label">Readings Done</span></div>
          </div>
        </div>
      </section>

      <section className="testimonials-grid-section">
        <div className="container">
          <div className="testimonials-grid-full">
            {testimonials.map(({ name, location, stars, service, text }) => (
              <div key={name} className="card testimonial-full-card">
                <div className="testimonial-full-card__top">
                  <div className="stars">{'★'.repeat(stars)}</div>
                  <span className="badge">{service}</span>
                </div>
                <p className="testimonial-full-card__text">"{text}"</p>
                <div className="testimonial-full-card__author">
                  <div className="testimonial-avatar">{name[0]}</div>
                  <div>
                    <div className="testimonial-full-card__name">{name}</div>
                    <div className="testimonial-full-card__location">{location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-cta">
        <div className="container testimonials-cta__inner">
          <h2 className="section-title">Ready for Your Own Experience?</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>Join over 1,000 clients who found the clarity they were looking for.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link to="/booking" className="btn btn-gold">✦ Book a Reading</Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}
