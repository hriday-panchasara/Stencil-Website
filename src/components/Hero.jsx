import { STENCIL } from '../data';

export default function Hero() {
  return (
    <section className="hero">
      <img
        src="assets/DSC_1684-scaled.jpg"
        alt=""
        className="hero-img"
      />
      <div className="hero-vignette" />
      <div className="hero-inner">
        <div className="hero-top-meta">
          <div className="hero-meta-col" />
          <div className="hero-meta-col right">
            <span>Established {STENCIL.estd}</span>
          </div>
        </div>

        <h1 className="hero-headline">
          Delivering on<br />our promises.
        </h1>

        <div className="hero-bottom-bar">
          <div>
            <div className="hero-bb-label">Now Building</div>
            <div className="hero-bb-val">Pfizer R&amp;D Block, Thane</div>
          </div>
          <div>
            <div className="hero-bb-label">Sectors</div>
            <div className="hero-bb-val">MNC · Healthcare · Pharma · Retail</div>
          </div>
          <div>
            <div className="hero-bb-label">Footprint</div>
            <div className="hero-bb-val">4.2M sq ft delivered, 14 states</div>
          </div>
          <div>
            <div className="hero-bb-label">Speak with us</div>
            <div className="hero-bb-val">{STENCIL.phone}</div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">Scroll</div>
    </section>
  );
}
