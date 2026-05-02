import { CLIENTS } from '../data';

const marquee = [...CLIENTS, ...CLIENTS];

export default function Clients() {
  return (
    <section className="clients" id="clients">
      <div className="clients-head">
        <div>
          <div className="sec-label">(05) — Clientele</div>
          <h2 className="clients-title">In good company.</h2>
        </div>
        <span className="sec-label">40+ marquee clients · since 1989</span>
      </div>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {marquee.map((c, i) => (
            <div key={i} className="marquee-pill">{c}</div>
          ))}
        </div>
      </div>
      <div className="mission">
        <div className="mission-label">(06) — Our Mission</div>
        <p className="mission-q">
          To offer a complete range of design, fitout and contracting solutions by delivering high-quality, cost-effective projects — with our clients&apos; relationship as our number one priority.
        </p>
        <div className="mission-attr">— Stencil Engineering, est. 1989</div>
      </div>
    </section>
  );
}
