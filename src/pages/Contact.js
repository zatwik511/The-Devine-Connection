import { useState } from 'react';
import './Contact.css';

const WHATSAPP = 'https://wa.me/91XXXXXXXXXX?text=Hi%20Swati%2C%20I%20would%20like%20to%20get%20in%20touch.';
const INSTAGRAM = 'https://www.instagram.com/_the_divine_connection/';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero__bg" />
        <div className="container contact-hero__content">
          <div className="badge">Get In Touch</div>
          <h1 className="contact-hero__title">Contact Me</h1>
          <p className="contact-hero__subtitle">
            Have a question before booking? Want to learn more? I'm here to help.
          </p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-main__inner">
          {/* Info */}
          <div className="contact-info">
            <h2 className="contact-info__title">Reach Out</h2>
            <p className="contact-info__intro">
              Whether you have a question about a service, need guidance on which reading to choose,
              or simply want to connect — I'd love to hear from you.
            </p>

            <div className="contact-info__items">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="contact-info__item">
                <div className="contact-info__item-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div>
                  <div className="contact-info__item-label">WhatsApp</div>
                  <div className="contact-info__item-value">+91 XXXXXXXXXX</div>
                </div>
              </a>

              <a href="mailto:thedivineconnection@gmail.com" className="contact-info__item">
                <div className="contact-info__item-icon">✉</div>
                <div>
                  <div className="contact-info__item-label">Email</div>
                  <div className="contact-info__item-value">thedivineconnection@gmail.com</div>
                </div>
              </a>

              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="contact-info__item">
                <div className="contact-info__item-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
                <div>
                  <div className="contact-info__item-label">Instagram</div>
                  <div className="contact-info__item-value">@_the_divine_connection</div>
                </div>
              </a>

              <div className="contact-info__item contact-info__item--static">
                <div className="contact-info__item-icon">🕐</div>
                <div>
                  <div className="contact-info__item-label">Working Hours</div>
                  <div className="contact-info__item-value">Mon – Sat: 10 AM – 7 PM IST</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-form-success">
                <div className="contact-form-success__icon">✦</div>
                <h3>Message Received!</h3>
                <p>Thank you for reaching out. I'll respond within 24 hours. For urgent queries, please WhatsApp me directly.</p>
                <button className="btn btn-outline" onClick={() => setSubmitted(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3 className="contact-form__title">Send a Message</h3>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label>Your Name *</label>
                    <input name="name" type="text" required placeholder="Full name" value={form.name} onChange={handleChange} />
                  </div>
                  <div className="contact-form__field">
                    <label>Email Address *</label>
                    <input name="email" type="email" required placeholder="your@email.com" value={form.email} onChange={handleChange} />
                  </div>
                </div>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label>Phone / WhatsApp</label>
                    <input name="phone" type="tel" placeholder="+91 XXXXXXXXXX" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="contact-form__field">
                    <label>Subject</label>
                    <select name="subject" value={form.subject} onChange={handleChange}>
                      <option value="">Select a topic</option>
                      <option>Booking Enquiry</option>
                      <option>Service Question</option>
                      <option>Pricing</option>
                      <option>General Question</option>
                    </select>
                  </div>
                </div>
                <div className="contact-form__field">
                  <label>Message *</label>
                  <textarea name="message" required rows={5} placeholder="Tell me what's on your mind..." value={form.message} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message ✦
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
