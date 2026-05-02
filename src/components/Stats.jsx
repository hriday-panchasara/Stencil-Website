import { STATS } from '../data';

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-inner">
        <div className="stats-preface">
          <span>(03) — In Numbers</span>
          <span>As of Q2 2026</span>
        </div>
        {STATS.map((s, i) => (
          <div key={i} className="stats-cell">
            <div className="stats-v">{s.v}</div>
            <div className="stats-l">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
