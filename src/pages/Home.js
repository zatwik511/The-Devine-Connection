import { Link } from 'react-router-dom';
import './Home.css';

const WHATSAPP = 'https://wa.me/91XXXXXXXXXX?text=Hi%20Swati%2C%20I%20would%20like%20to%20book%20a%20consultation.';

const stats = [
  { value: '1000+', label: 'Happy Clients' },
  { value: '8+', label: 'Years Experience' },
  { value: '5000+', label: 'Readings Done' },
  { value: '100%', label: 'Confidential' },
];

const services = [
  { icon: '🃏', title: 'Tarot Reading', desc: 'Gain clarity on life situations through the ancient wisdom of tarot cards.' },
  { icon: '♈', title: 'Vedic Astrology', desc: 'Understand your destiny through your birth chart and planetary positions.' },
  { icon: '💼', title: 'Career Guidance', desc: 'Find your true calling and make confident career decisions.' },
  { icon: '💕', title: 'Relationship & Love', desc: 'Navigate relationships with deeper understanding and compassion.' },
  { icon: '🔢', title: 'Numerology', desc: 'Discover the power of numbers in shaping your life path.' },
  { icon: '✨', title: 'Spiritual Healing', desc: 'Reconnect with your inner self and find peace through spiritual guidance.' },
];

const testimonials = [
  {
    name: 'Priya S.',
    location: 'Mumbai',
    stars: 5,
    text: 'Swati\'s tarot reading was incredibly accurate. She gave me the clarity I needed about my career change. Her guidance was warm, compassionate, and spot on!',
  },
  {
    name: 'Rahul M.',
    location: 'Delhi',
    stars: 5,
    text: 'I was skeptical at first but after my astrology session with Swati, I was blown away. She described my situation perfectly without me telling her anything.',
  },
  {
    name: 'Ananya K.',
    location: 'Bangalore',
    stars: 5,
    text: 'The relationship reading I got helped me understand my partner better. Swati is gentle, accurate, and truly cares about your wellbeing.',
  },
];

export default function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__particles">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="hero__particle" style={{ '--i': i }} />
          ))}
        </div>
        <div className="container hero__content">
          <div className="badge">✦ Trusted Spiritual Guide</div>
          <h1 className="hero__title">
            Guiding You Through
            <span className="hero__title-accent"> Astrology, Tarot</span>
            <br />& Spiritual Insight
          </h1>
          <p className="hero__subtitle">
            With Swati Ssrivastava — your personal guide to clarity, healing, and self-discovery.
            Every reading is a sacred, confidential journey crafted just for you.
          </p>
          <div className="hero__actions">
            <Link to="/booking" className="btn btn-gold">✦ Book a Reading</Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Consultation
            </a>
            <Link to="/services" className="btn btn-outline">View Services</Link>
          </div>
        </div>
        <div className="hero__scroll-hint">
          <span />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map(({ value, label }) => (
              <div key={label} className="stat-item">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-items">
            {['✦ Personalized Guidance', '✦ Confidential Sessions', '✦ Online & Offline', '✦ Trusted by 1000+ Clients', '✦ Multiple Languages'].map(item => (
              <span key={item} className="trust-item">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Services Offered</h2>
          <div className="divider" />
          <p className="section-subtitle">
            Discover a range of spiritual services designed to bring clarity, healing, and guidance to every area of your life.
          </p>
          <div className="services-grid">
            {services.map(({ icon, title, desc }) => (
              <div key={title} className="card service-card">
                <div className="service-card__icon">{icon}</div>
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__desc">{desc}</p>
                <Link to="/services" className="service-card__link">Learn More →</Link>
              </div>
            ))}
          </div>
          <div className="services-section__cta">
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="about-snippet">
        <div className="container about-snippet__inner">
          <div className="about-snippet__image-wrap">
            <div className="about-snippet__image-placeholder">
              <span className="about-snippet__symbol">✦</span>
              <p>Photo Coming Soon</p>
            </div>
          </div>
          <div className="about-snippet__content">
            <div className="badge">About Swati</div>
            <h2 className="about-snippet__title">A Guide Who Truly Understands You</h2>
            <div className="divider" style={{ margin: '16px 0 24px', textAlign: 'left' }} />
            <p>
              With over 8 years of experience in Vedic Astrology and Tarot, Swati Ssrivastava has helped
              thousands of people find clarity in love, career, family, and spiritual growth.
            </p>
            <p style={{ marginTop: '12px' }}>
              Her approach is warm, non-judgmental, and deeply intuitive — blending ancient wisdom with modern
              understanding so that every reading feels personal and meaningful.
            </p>
            <div className="about-snippet__highlights">
              {['Certified Tarot Reader', 'Vedic Astrology Expert', 'Numerology Practitioner', 'Spiritual Counselor'].map(h => (
                <span key={h} className="about-snippet__highlight">✦ {h}</span>
              ))}
            </div>
            <Link to="/about" className="btn btn-outline" style={{ marginTop: '28px' }}>Read My Story</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Clients Say</h2>
          <div className="divider" />
          <p className="section-subtitle">Real experiences from real people whose lives have been touched.</p>
          <div className="testimonials-grid">
            {testimonials.map(({ name, location, stars, text }) => (
              <div key={name} className="card testimonial-card">
                <div className="stars">{'★'.repeat(stars)}</div>
                <p className="testimonial-card__text">"{text}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{name[0]}</div>
                  <div>
                    <div className="testimonial-card__name">{name}</div>
                    <div className="testimonial-card__location">{location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="services-section__cta">
            <Link to="/testimonials" className="btn btn-outline">Read More Reviews</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-section__glow" />
        <div className="container cta-section__inner">
          <div className="badge">Begin Your Journey</div>
          <h2 className="cta-section__title">Ready to Find Your Answers?</h2>
          <p className="cta-section__subtitle">
            Your first step toward clarity is just one booking away. Sessions are available online via Zoom or WhatsApp.
          </p>
          <div className="hero__actions">
            <Link to="/booking" className="btn btn-gold">✦ Book a Session</Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
