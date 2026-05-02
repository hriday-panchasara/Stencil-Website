import { PROCESS } from '../data';

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="process-inner">
        <div className="process-head">
          <div className="sec-label">(07) — How we work</div>
          <div>
            <h2 className="process-title">Five stages.<br />One handover.</h2>
            <p className="process-sub">
              We treat every project the same way — whether it&apos;s a 4,000 sq ft clinic refurb or a 1.2 lakh sq ft global capability centre. The depth of the brief changes; the rigour does not.
            </p>
          </div>
        </div>
        <div className="process-steps">
          {PROCESS.map(s => (
            <div key={s.n} className="process-step">
              <span className="process-dot" />
              <span className="process-n">STAGE — {s.n}</span>
              <span className="process-name">{s.name}</span>
              <span className="process-d">{s.d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
