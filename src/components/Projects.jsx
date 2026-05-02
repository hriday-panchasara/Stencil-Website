import { PROJECTS } from '../data';

const FILTERS = ['All', 'MNC', 'Healthcare', 'Pharma', 'Hospitality', 'Retail'];

export default function Projects() {
  return (
    <section className="projects" id="work">
      <div className="projects-inner">
        <div className="projects-head">
          <div>
            <div className="projects-label">(04) — Selected Work</div>
            <h2 className="projects-title">Built across India,<br />finished to the millimetre.</h2>
          </div>
          <div className="projects-filters">
            {FILTERS.map((f, i) => (
              <span key={f} className={i === 0 ? 'filter-active' : ''}>{f}</span>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <a key={i} href="#work" className={`proj-card col-span-${p.span}`}>
              <div className="proj-img-wrap" style={{ aspectRatio: p.ratio }}>
                <img src={p.img} alt={p.title} loading="lazy" />
                <div className="proj-cap">{p.location} · {p.year}</div>
              </div>
              <div className="proj-meta">
                <span className="proj-title">{p.title}</span>
                <span className="proj-tag">↗ View</span>
              </div>
              <div className="proj-sub">
                <span>{p.sector}</span>
                <span>{p.area}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
