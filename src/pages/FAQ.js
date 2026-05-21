import { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const WHATSAPP = 'https://wa.me/91XXXXXXXXXX?text=Hi%20Swati%2C%20I%20have%20a%20question%20about%20a%20reading.';

const faqs = [
  {
    category: 'About Readings',
    items: [
      { q: 'How does tarot reading work?', a: 'Tarot cards are a tool for accessing intuition and symbolic wisdom. During a reading, I draw cards that correspond to your current energy, situation, and the question you bring. The cards don\'t predict a fixed future — they reveal the energies at play and help you make more conscious choices.' },
      { q: 'Is astrology actually accurate?', a: 'Vedic astrology is an ancient science that has been practiced for over 5,000 years. A skilled reading based on your exact birth time, date, and place can reveal remarkably accurate insights about personality, life patterns, and timing of events. Accuracy depends on the information provided and the skill of the reader.' },
      { q: 'What is the difference between tarot and astrology?', a: 'Astrology is based on your birth chart — the positions of planets at the time of your birth. It provides long-term insights about your life path. Tarot is more situational — it reflects the current energies around a specific question or life area. Both are complementary and I often use them together for a complete picture.' },
      { q: 'Can you tell me my exact future?', a: 'No honest reader can tell you a fixed, certain future — because free will plays a major role in how our lives unfold. What I can do is reveal current energies, likely outcomes based on present patterns, and the best timing for decisions. The goal is to empower you, not create dependency.' },
    ],
  },
  {
    category: 'Confidentiality & Privacy',
    items: [
      { q: 'Are my consultations confidential?', a: 'Absolutely. Everything shared in a session — your personal details, questions, and the content of your reading — is completely private. I do not share, store, or discuss client information with anyone.' },
      { q: 'Can I ask relationship questions about another person?', a: 'Yes. Many clients ask about relationships — partners, family, colleagues. While I can read the energies around a relationship, I focus on giving you clarity and guidance for your role, rather than making judgments about the other person.' },
    ],
  },
  {
    category: 'Booking & Sessions',
    items: [
      { q: 'How long is a session?', a: 'Session duration depends on the service. A Yes/No tarot reading is 15–20 minutes. Most tarot and astrology sessions run 45–75 minutes. Check the Services page for exact durations for each offering.' },
      { q: 'Are sessions available online?', a: 'Yes. All sessions are available online via Zoom or WhatsApp video call. I work with clients across India and internationally. In-person sessions are available in select cases — please inquire via WhatsApp.' },
      { q: 'How do I prepare for a session?', a: 'Come with an open mind and, if you have specific questions, write them down beforehand. For astrology, have your birth date, exact time, and place ready. There\'s no right or wrong way to approach a reading — just be yourself.' },
      { q: 'Can I reschedule or cancel a booking?', a: 'Yes. Please inform me at least 24 hours in advance via WhatsApp to reschedule. Cancellations made less than 12 hours before the session may not be eligible for a refund. Please see the Terms for details.' },
    ],
  },
  {
    category: 'Remedies & Spiritual Guidance',
    items: [
      { q: 'Do you offer remedies?', a: 'Yes. Depending on your chart and situation, I may suggest Vedic remedies such as gemstones, mantras, rituals, fasting, or charitable acts. These are always optional and explained clearly. I don\'t sell products — recommendations are made purely for your benefit.' },
      { q: 'Can astrology and tarot replace medical or legal advice?', a: 'No. Astrology and tarot are spiritual guidance tools meant to complement — not replace — professional medical, legal, or financial advice. If you are facing a health, legal, or financial crisis, please consult qualified professionals. My readings support your decision-making, not substitute for expert guidance.' },
    ],
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <button className="faq-item__question" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span className="faq-item__toggle">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="faq-item__answer"><p>{a}</p></div>}
    </div>
  );
}

export default function FAQ() {
  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="faq-hero__bg" />
        <div className="container faq-hero__content">
          <div className="badge">Common Questions</div>
          <h1 className="faq-hero__title">Frequently Asked Questions</h1>
          <p className="faq-hero__subtitle">
            Everything you need to know before booking your first session — answered honestly.
          </p>
        </div>
      </section>

      <section className="faq-list">
        <div className="container faq-list__inner">
          {faqs.map(({ category, items }) => (
            <div key={category} className="faq-category">
              <h2 className="faq-category__title">{category}</h2>
              <div className="faq-items">
                {items.map(item => <FAQItem key={item.q} {...item} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-contact">
        <div className="container faq-contact__inner">
          <h2 className="section-title">Still Have Questions?</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            I'm happy to answer any questions before you book. Just send me a message.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Ask on WhatsApp</a>
            <Link to="/contact" className="btn btn-outline">Contact Form</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
