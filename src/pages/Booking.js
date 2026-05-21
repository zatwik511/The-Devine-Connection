import { Link } from 'react-router-dom';
import './Booking.css';

const WHATSAPP = 'https://wa.me/91XXXXXXXXXX?text=Hi%20Swati%2C%20I%20would%20like%20to%20book%20a%20session.%20Please%20let%20me%20know%20your%20availability.';
const CALENDLY = 'https://calendly.com/YOUR_CALENDLY_LINK';

const services = [
  { name: 'Yes / No Tarot', duration: '15–20 min', price: '₹ 500' },
  { name: 'Tarot Reading', duration: '45–60 min', price: '₹ 1,500' },
  { name: 'Numerology', duration: '45 min', price: '₹ 1,200' },
  { name: 'Career Guidance', duration: '45 min', price: '₹ 1,500' },
  { name: 'Vedic Astrology', duration: '60–75 min', price: '₹ 2,000' },
  { name: 'Spiritual Healing', duration: '60 min', price: '₹ 2,000' },
  { name: 'Relationship Compatibility', duration: '60 min', price: '₹ 2,500' },
  { name: 'Marriage Consultation', duration: '75 min', price: '₹ 3,000' },
  { name: 'Monthly Forecast', duration: 'Written Report', price: '₹ 800/mo' },
];

const steps = [
  { step: '01', title: 'Choose Your Service', desc: 'Pick the reading that matches what you\'re seeking clarity on.' },
  { step: '02', title: 'Select a Time Slot', desc: 'Use the calendar below to pick a date and time that works for you.' },
  { step: '03', title: 'Complete Payment', desc: 'Pay securely via Razorpay, UPI, or ask about WhatsApp-first options.' },
  { step: '04', title: 'Receive Confirmation', desc: 'You\'ll get a WhatsApp/email confirmation with session details and a Zoom link.' },
];

export default function Booking() {
  return (
    <main className="booking-page">
      <section className="booking-hero">
        <div className="booking-hero__bg" />
        <div className="container booking-hero__content">
          <div className="badge">Book a Session</div>
          <h1 className="booking-hero__title">Begin Your Journey</h1>
          <p className="booking-hero__subtitle">
            Sessions are available online via Zoom or WhatsApp. All readings are confidential and personalized.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="booking-steps">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="divider" />
          <div className="booking-steps__grid">
            {steps.map(({ step, title, desc }) => (
              <div key={step} className="booking-step">
                <div className="booking-step__number">{step}</div>
                <h3 className="booking-step__title">{title}</h3>
                <p className="booking-step__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Selector */}
      <section className="booking-services">
        <div className="container">
          <h2 className="section-title">Choose a Service</h2>
          <div className="divider" />
          <div className="booking-services__grid">
            {services.map(({ name, duration, price }) => (
              <div key={name} className="booking-service-card card">
                <div className="booking-service-card__name">{name}</div>
                <div className="booking-service-card__meta">
                  <span>⏱ {duration}</span>
                </div>
                <div className="booking-service-card__price">{price}</div>
              </div>
            ))}
          </div>
          <p className="booking-services__note">
            Not sure which service to pick? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a> and I'll help you choose.
          </p>
        </div>
      </section>

      {/* Booking Options */}
      <section className="booking-options">
        <div className="container">
          <h2 className="section-title">Book Your Session</h2>
          <div className="divider" />
          <div className="booking-options__grid">

            {/* Calendly */}
            <div className="booking-option card">
              <div className="booking-option__icon">📅</div>
              <h3 className="booking-option__title">Calendar Booking</h3>
              <p className="booking-option__desc">Pick a date and time that works for you. You'll receive an automatic confirmation with all session details.</p>
              <div className="booking-option__calendly">
                <div className="calendly-placeholder">
                  <p>📅 Calendly Booking</p>
                  <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Add your Calendly link to enable live scheduling</p>
                  <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-gold" style={{ marginTop: '16px' }}>
                    Schedule a Session
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="booking-option card">
              <div className="booking-option__icon">💬</div>
              <h3 className="booking-option__title">WhatsApp Consultation</h3>
              <p className="booking-option__desc">Prefer to discuss before booking? Send me a message on WhatsApp and we'll find the right session for you.</p>
              <div className="booking-option__wa">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Message on WhatsApp
                </a>
                <ul className="booking-option__features">
                  <li>✦ Discuss your needs first</li>
                  <li>✦ Ask any questions</li>
                  <li>✦ Confirm timing manually</li>
                  <li>✦ UPI / bank transfer payment</li>
                </ul>
              </div>
            </div>

            {/* Razorpay */}
            <div className="booking-option card">
              <div className="booking-option__icon">💳</div>
              <h3 className="booking-option__title">Secure Online Payment</h3>
              <p className="booking-option__desc">Pay securely using Razorpay — accepts UPI, cards, net banking, and wallets. Payment confirms your booking instantly.</p>
              <div className="booking-option__razorpay">
                <div className="razorpay-placeholder">
                  <p>💳 Razorpay Integration</p>
                  <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Add your Razorpay payment link to enable online payments</p>
                  <button className="btn btn-gold" style={{ marginTop: '16px' }}>Pay & Book Now</button>
                </div>
                <ul className="booking-option__features">
                  <li>✦ UPI, Cards, Net Banking</li>
                  <li>✦ 100% Secure</li>
                  <li>✦ Instant confirmation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="booking-note">
        <div className="container booking-note__inner">
          <p className="booking-note__text">
            ✦ All sessions are conducted online via <strong>Zoom</strong> or <strong>WhatsApp Video</strong>.
            Please have your <strong>birth date, time, and place</strong> ready for astrology sessions.
            Sessions are available <strong>Mon–Sat, 10 AM – 7 PM IST</strong>.
          </p>
          <Link to="/faq" className="btn btn-outline">Read FAQ</Link>
        </div>
      </section>
    </main>
  );
}
