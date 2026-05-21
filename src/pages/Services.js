import { Link } from 'react-router-dom';
import './Services.css';

const WHATSAPP = 'https://wa.me/91XXXXXXXXXX?text=Hi%20Swati%2C%20I%20would%20like%20to%20book%20a%20consultation.';

const services = [
  {
    icon: '🃏',
    title: 'Tarot Reading',
    desc: 'Gain deep clarity on life situations, decisions, and energies using the ancient wisdom of tarot. Whether you have a specific question or seek a general reading, the cards reveal what you need to know.',
    covers: ['Love & Relationships', 'Career & Finance', 'Health & Wellbeing', 'General Life Path'],
    duration: '45 – 60 min',
    price: '₹ 1,500',
    mode: 'Online (Zoom / WhatsApp)',
  },
  {
    icon: '♈',
    title: 'Vedic Astrology',
    desc: 'A comprehensive analysis of your birth chart (kundli) to reveal your life purpose, strengths, challenges, and the timing of important life events based on ancient Vedic wisdom.',
    covers: ['Birth Chart Analysis', 'Dasha & Transit Predictions', 'Career & Finance', 'Health & Longevity'],
    duration: '60 – 75 min',
    price: '₹ 2,000',
    mode: 'Online (Zoom / WhatsApp)',
  },
  {
    icon: '💕',
    title: 'Relationship Compatibility',
    desc: 'Understanding your compatibility with a partner using both astrology and tarot. Ideal for couples, those considering marriage, or anyone seeking clarity in love.',
    covers: ['Kundli Matching', 'Tarot Compatibility Spread', 'Communication Patterns', 'Future of the Relationship'],
    duration: '60 min',
    price: '₹ 2,500',
    mode: 'Online (Zoom / WhatsApp)',
  },
  {
    icon: '💍',
    title: 'Marriage Consultation',
    desc: 'Specialized consultation for marriage timing, compatibility analysis, and guidance for couples planning to get married or navigating marital challenges.',
    covers: ['Marriage Timing', 'Mangal Dosha Analysis', 'Partner Compatibility', 'Remedies & Guidance'],
    duration: '75 min',
    price: '₹ 3,000',
    mode: 'Online / Offline',
  },
  {
    icon: '💼',
    title: 'Career Guidance',
    desc: 'Find clarity on career choices, job changes, business decisions, and the best timing for professional moves using astrology and tarot together.',
    covers: ['Right Career Path', 'Job Change Timing', 'Business Prospects', 'Promotion & Growth'],
    duration: '45 min',
    price: '₹ 1,500',
    mode: 'Online (Zoom / WhatsApp)',
  },
  {
    icon: '🔢',
    title: 'Numerology',
    desc: 'Discover the hidden power of numbers in your name and birth date. Understand your life path, personality, destiny number, and how numbers influence your daily life.',
    covers: ['Life Path Number', 'Destiny & Soul Number', 'Name Analysis', 'Lucky Numbers & Dates'],
    duration: '45 min',
    price: '₹ 1,200',
    mode: 'Online (WhatsApp / Zoom)',
  },
  {
    icon: '⚡',
    title: 'Yes / No Tarot',
    desc: 'A quick, focused reading for when you need a direct answer to a specific question. Fast, clear, and to the point.',
    covers: ['1 Specific Question', 'Card Explanation', 'Short Guidance'],
    duration: '15 – 20 min',
    price: '₹ 500',
    mode: 'Online (WhatsApp)',
  },
  {
    icon: '✨',
    title: 'Spiritual Healing',
    desc: 'A holistic session focused on energy clearing, identifying blockages in your life, and guidance on spiritual practices like meditation, crystals, and affirmations.',
    covers: ['Energy Reading', 'Chakra Guidance', 'Manifestation Practices', 'Spiritual Remedies'],
    duration: '60 min',
    price: '₹ 2,000',
    mode: 'Online (Zoom)',
  },
  {
    icon: '📅',
    title: 'Monthly Forecast',
    desc: 'A personalized monthly forecast report delivered to you via WhatsApp or email, covering key themes, opportunities, and challenges for the month ahead.',
    covers: ['Monthly Tarot Pull', 'Planetary Influences', 'Career & Love Highlights', 'Dos & Don\'ts'],
    duration: 'Written Report',
    price: '₹ 800 / month',
    mode: 'WhatsApp / Email',
  },
];

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero__bg" />
        <div className="container services-hero__content">
          <div className="badge">My Offerings</div>
          <h1 className="services-hero__title">Services & Readings</h1>
          <p className="services-hero__subtitle">
            Every service is crafted with intention, delivered with care, and designed to bring you real clarity.
          </p>
        </div>
      </section>

      <section className="services-list">
        <div className="container">
          <div className="services-cards">
            {services.map(({ icon, title, desc, covers, duration, price, mode }) => (
              <div key={title} className="service-detail-card">
                <div className="service-detail-card__header">
                  <span className="service-detail-card__icon">{icon}</span>
                  <div>
                    <h2 className="service-detail-card__title">{title}</h2>
                    <div className="service-detail-card__meta">
                      <span>⏱ {duration}</span>
                      <span>📍 {mode}</span>
                    </div>
                  </div>
                  <div className="service-detail-card__price">{price}</div>
                </div>
                <p className="service-detail-card__desc">{desc}</p>
                <div className="service-detail-card__covers">
                  <span className="service-detail-card__covers-label">This covers:</span>
                  <div className="service-detail-card__tags">
                    {covers.map(c => <span key={c} className="service-tag">{c}</span>)}
                  </div>
                </div>
                <div className="service-detail-card__actions">
                  <Link to="/booking" className="btn btn-primary">Book This Session</Link>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-note">
        <div className="container services-note__inner">
          <h2 className="section-title">Not Sure Which Service to Pick?</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Send me a message on WhatsApp and I'll help you choose the right reading for your situation — no pressure, no obligation.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ marginTop: '24px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
