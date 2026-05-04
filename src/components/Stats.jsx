import { useEffect, useRef, useState } from 'react';
import { STATS } from '../data';

function parseStat(v) {
  const m = v.match(/^(\d+)(.*)/);
  return m ? { num: parseInt(m[1], 10), suffix: m[2] } : { num: 0, suffix: v };
}

function CountUp({ to, suffix, active, duration }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let startTime = null;
    const animate = (ts) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(animate);
      else setCount(to);
    };
    requestAnimationFrame(animate);
  }, [active, to, duration]);

  return <>{count}{suffix}</>;
}

export default function Stats() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="stats" ref={ref}>
      <div className="stats-inner">
        <div className="stats-preface">
          <span>In Numbers</span>
        </div>
        {STATS.map((s, i) => {
          const { num, suffix } = parseStat(s.v);
          return (
            <div key={i} className="stats-cell">
              <div className="stats-v">
                <CountUp to={num} suffix={suffix} active={active} duration={1600 + i * 200} />
              </div>
              <div className="stats-l">{s.l}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
