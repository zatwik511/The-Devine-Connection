import { Link } from 'react-router-dom';
import './About.css';

const strengths = [
  { icon: '🃏', title: 'Tarot Reading', desc: 'Deep intuitive readings using multiple tarot traditions.' },
  { icon: '♈', title: 'Vedic Astrology', desc: 'Birth chart analysis, dasha predictions, and transit readings.' },
  { icon: '🔢', title: 'Numerology', desc: 'Life path, destiny numbers, and compatibility analysis.' },
  { icon: '💕', title: 'Relationship Guidance', desc: 'Love compatibility, marriage timing, and healing heartbreaks.' },
  { icon: '💼', title: 'Career & Finance', desc: 'Right timing for career moves, business, and investments.' },
  { icon: '✨', title: 'Spiritual Healing', desc: 'Energy clearing, chakra guidance, and manifestation practices.' },
];

export default function About() {
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__bg" />
        <div className="container about-hero__content">
          <div className="badge">About Me</div>
          <h1 className="about-hero__title">Swati Ssrivastava</h1>
          <p className="about-hero__subtitle">Astrologer · Tarot Reader · Spiritual Guide</p>
        </div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="container about-story__inner">
          <div className="about-story__image-wrap">
            <div className="about-story__image-placeholder">
              <span style={{ fontSize: '4rem', color: 'var(--gold)', opacity: 0.3 }}>✦</span>
              <p style={{ color: 'var(--text-muted)' }}>Photo Coming Soon</p>
            </div>
          </div>
          <div className="about-story__content">
            <h2 className="about-story__title">My Journey Into the Stars</h2>
            <div className="divider" style={{ margin: '16px 0 24px', textAlign: 'left' }} />
            <p>
              My journey into astrology and tarot began over 8 years ago when I was searching for answers
              during one of the most uncertain periods of my own life. The ancient wisdom I discovered didn't
              just give me answers — it gave me a language to understand my soul.
            </p>
            <p style={{ marginTop: '14px' }}>
              What started as personal exploration became a calling. I studied Vedic Astrology under
              experienced mentors, received formal training in tarot reading, and deepened my understanding
              through numerology and spiritual healing practices. Today, I've had the privilege of guiding
              over 1,000 clients across India and internationally.
            </p>
            <p style={{ marginTop: '14px' }}>
              I believe that every person carries a unique cosmic blueprint. My role is simply to help
              you read yours — with honesty, compassion, and the deepest respect for your journey.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="about-philosophy">
        <div className="container">
          <h2 className="section-title">My Philosophy</h2>
          <div className="divider" />
          <div className="about-philosophy__grid">
            {[
              { symbol: '🌙', title: 'Honest Guidance', desc: 'I believe in telling you the truth — gently but clearly. A reading that only tells you what you want to hear serves no one.' },
              { symbol: '🕊️', title: 'Non-Judgmental Space', desc: 'Whatever your question — relationships, career, family — you will always be met with warmth and zero judgment.' },
              { symbol: '🌟', title: 'Empowerment Over Dependency', desc: 'My goal is to empower you to make better decisions, not to make you dependent on readings.' },
              { symbol: '🔒', title: 'Complete Confidentiality', desc: 'Everything you share stays between us. Your privacy is sacred and never compromised.' },
            ].map(({ symbol, title, desc }) => (
              <div key={title} className="card philosophy-card">
                <div className="philosophy-card__symbol">{symbol}</div>
                <h3 className="philosophy-card__title">{title}</h3>
                <p className="philosophy-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="about-expertise">
        <div className="container">
          <h2 className="section-title">Areas of Expertise</h2>
          <div className="divider" />
          <div className="expertise-grid">
            {strengths.map(({ icon, title, desc }) => (
              <div key={title} className="expertise-item">
                <span className="expertise-item__icon">{icon}</span>
                <div>
                  <h4 className="expertise-item__title">{title}</h4>
                  <p className="expertise-item__desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container about-cta__inner">
          <h2 className="section-title">Ready to Begin?</h2>
          <p className="section-subtitle">Let's explore what the stars and cards have to say about your journey.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/booking" className="btn btn-gold">✦ Book a Reading</Link>
            <Link to="/services" className="btn btn-outline">View Services</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
