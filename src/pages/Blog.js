import './Blog.css';

const posts = [
  { icon: '☿', category: 'Astrology', title: 'Mercury Retrograde: What It Really Means for You', date: 'May 15, 2025', readTime: '5 min read', excerpt: 'Mercury retrograde gets a bad reputation, but it\'s actually a powerful time for reflection, revision, and reconnection. Here\'s how to navigate it with grace.' },
  { icon: '🌕', category: 'Moon Magic', title: 'Full Moon Rituals to Release What No Longer Serves You', date: 'May 10, 2025', readTime: '6 min read', excerpt: 'The full moon is the perfect time to let go of old patterns, relationships, and beliefs. Here are 5 powerful rituals you can do from home.' },
  { icon: '🃏', category: 'Tarot', title: 'The Major Arcana Explained: A Beginner\'s Guide', date: 'May 5, 2025', readTime: '8 min read', excerpt: 'The 22 Major Arcana cards represent the great journey of the soul. Understanding them deeply can transform how you approach every reading.' },
  { icon: '☊', category: 'Astrology', title: 'Rahu and Ketu: The Shadow Planets That Shape Your Destiny', date: 'April 28, 2025', readTime: '7 min read', excerpt: 'In Vedic astrology, Rahu and Ketu are the nodes of the Moon — and their placement in your chart reveals your karmic past and soul\'s purpose.' },
  { icon: '❤️', category: 'Love & Relationships', title: 'Love Compatibility by Zodiac Sign: The Complete Guide', date: 'April 20, 2025', readTime: '10 min read', excerpt: 'Which signs are truly compatible? Which combinations challenge each other to grow? Discover the cosmic truth behind love compatibility in astrology.' },
  { icon: '🌟', category: 'Manifestation', title: 'How to Manifest Using the Moon Phases', date: 'April 12, 2025', readTime: '5 min read', excerpt: 'The moon\'s energy is one of the most powerful forces for manifestation. Learn how to align your intentions with each phase of the lunar cycle.' },
  { icon: '🔢', category: 'Numerology', title: 'What Your Life Path Number Reveals About You', date: 'April 5, 2025', readTime: '6 min read', excerpt: 'Your life path number is the most important number in numerology. Calculated from your birth date, it reveals your core personality and life purpose.' },
  { icon: '♈', category: 'Zodiac', title: 'Your May 2025 Monthly Horoscope — All Signs', date: 'May 1, 2025', readTime: '12 min read', excerpt: 'What does May 2025 hold for each zodiac sign? From career shifts to love breakthroughs, here\'s your detailed monthly forecast.' },
  { icon: '💎', category: 'Spiritual', title: 'Crystals for Beginners: Which Stone Is Right for You?', date: 'March 28, 2025', readTime: '7 min read', excerpt: 'Crystals are ancient tools for healing, protection, and manifestation. This guide helps you choose the right stone based on your energy needs.' },
];

const categories = ['All', 'Astrology', 'Tarot', 'Moon Magic', 'Love & Relationships', 'Manifestation', 'Numerology', 'Spiritual', 'Zodiac'];

export default function Blog() {
  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="blog-hero__bg" />
        <div className="container blog-hero__content">
          <div className="badge">Spiritual Insights</div>
          <h1 className="blog-hero__title">The Divine Blog</h1>
          <p className="blog-hero__subtitle">
            Astrology, tarot wisdom, moon magic, and spiritual guidance — written to help you navigate life with more clarity.
          </p>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-categories">
            {categories.map(cat => (
              <button key={cat} className={`blog-category-btn${cat === 'All' ? ' blog-category-btn--active' : ''}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {posts.map(({ icon, category, title, date, readTime, excerpt }) => (
              <article key={title} className="card blog-card">
                <div className="blog-card__icon">{icon}</div>
                <div className="blog-card__meta">
                  <span className="badge">{category}</span>
                  <span className="blog-card__date">{date} · {readTime}</span>
                </div>
                <h2 className="blog-card__title">{title}</h2>
                <p className="blog-card__excerpt">{excerpt}</p>
                <button className="blog-card__link">Read More →</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-newsletter">
        <div className="blog-newsletter__bg" />
        <div className="container blog-newsletter__inner">
          <h2 className="section-title">Get Spiritual Insights in Your Inbox</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Subscribe to receive weekly tarot pulls, moon cycle guides, and astrological updates — all free.
          </p>
          <div className="blog-newsletter__form">
            <input type="email" placeholder="Your email address" className="blog-newsletter__input" />
            <button className="btn btn-gold">Subscribe</button>
          </div>
          <p className="blog-newsletter__note">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </main>
  );
}
