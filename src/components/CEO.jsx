import { STENCIL, TEAM } from '../data';

export default function CEO() {
  return (
    <section className="ceo">
      <div className="ceo-inner">
        <div className="ceo-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80&auto=format&fit=crop"
            alt="Managing Director"
          />
          <div className="ceo-img-cap">Mumbai · 2026</div>
        </div>
        <div>
          <div className="sec-label" style={{ marginBottom: 24 }}>(09) — From the Managing Director</div>
          <p className="ceo-q">
            We don&apos;t sell square feet. We sell the certainty that on opening day, the lights will come on, the air will be cold, the floor will be flush, and the brand will feel itself in the room.
          </p>
          <div className="ceo-attr">
            <div className="ceo-name">Hitesh Panchasara</div>
            <div className="ceo-role">Managing Director · {STENCIL.fullName}</div>
          </div>
          <div className="ceo-team">
            {TEAM.map(m => (
              <div key={m.name} className="ceo-t-row">
                <span>{m.name}</span>
                <span className="ceo-t-role">{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
