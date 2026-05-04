import { SERVICES, SECTORS } from '../data';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="sec-label">Services</div>
      <div className="services-inner">
        <div className="services-head">
          <h2 className="services-big">One contract.<br />Every discipline.</h2>
          <p className="services-sub">
            From the first space-planning sketch to the BMS commissioning report, we hold every trade in-house — so handovers are seams you don't see, and the client signs one contract, not twelve.
          </p>
        </div>

        <div className="services-list">
          {SERVICES.map((s, i) => (
            <div key={s} className="services-cell">
              <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc-name">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
