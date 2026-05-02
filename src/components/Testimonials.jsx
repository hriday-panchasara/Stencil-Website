import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials-inner">
        <div className="testimonials-head">
          <div>
            <div className="sec-label">(08) — In their words</div>
            <h2 className="testimonials-title">Said about us.</h2>
          </div>
          <span className="sec-label">4.8 ★ Google · 60+ reviews</span>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="test-card">
              <span className="test-open">&ldquo;</span>
              <p className="test-quote">{t.quote}</p>
              <div className="test-attr">
                <span className="test-name">{t.name}</span>
                <span className="test-role">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
