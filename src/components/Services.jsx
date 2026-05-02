import { SERVICES, SECTORS } from '../data';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-inner">
        <div className="services-head">
          <div className="sec-label">(02) — Capabilities</div>
          <div>
            <h2 className="services-big">One contract.<br />Every discipline.</h2>
            <p className="services-sub">
              From the first space-planning sketch to the BMS commissioning report, we hold every trade in-house — so handovers are seams you don't see, and the client signs one contract, not twelve.
            </p>
          </div>
        </div>

        <div className="services-list">
          {SERVICES.map((s, i) => (
            <a key={s} href="#services" className="services-cell">
              <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc-name">{s}</span>
              <span className="svc-arr">↗</span>
            </a>
          ))}
        </div>

        <div className="sectors" id="sectors">
          <div className="sectors-head">
            <h3 className="sectors-title">Sectors we build for</h3>
            <span className="sec-label">06 verticals · pan-India</span>
          </div>
          <div className="sectors-grid">
            {SECTORS.map(s => (
              <div key={s.n} className="sector-cell">
                <span className="sector-n">— {s.n}</span>
                <span className="sector-name">{s.name}</span>
                <span className="sector-desc">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
