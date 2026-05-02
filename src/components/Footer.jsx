import { STENCIL } from '../data';

const SITEMAP = ['Home', 'About', 'Services', 'Sectors', 'Work', 'Process', 'Clients', 'Careers', 'Contact'];
const STUDIOS = ['Mumbai (HQ)', 'Pune', 'Bengaluru', 'Ahmedabad', 'Delhi NCR'];
const CERTS   = ['ISO 9001 : 2015', 'ISO 14001 : 2015', 'ISO 45001 : 2018', 'OHSAS 18001 : 2007'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div>
            <div className="footer-col-label">{STENCIL.fullName}</div>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)', margin: 0, maxWidth: 320 }}>
              Interior designers and turnkey contractors. Building corporate, healthcare, pharma, hospitality and retail spaces across India since 1989.
            </p>
            <div className="footer-contact">
              {STENCIL.phone}<br />
              <span>{STENCIL.email}</span>
            </div>
          </div>
          <div>
            <div className="footer-col-label">Sitemap</div>
            <div className="footer-col-list">
              {SITEMAP.map(x => (
                <a key={x} href={`#${x.toLowerCase()}`}>{x}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="footer-col-label">Studios</div>
            <div className="footer-col-list">
              {STUDIOS.map(s => <span key={s}>{s}</span>)}
            </div>
          </div>
          <div>
            <div className="footer-col-label">Certifications</div>
            <div className="footer-cert">
              {CERTS.map(c => <span key={c}>{c}</span>)}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {STENCIL.fullName} · CIN U45200MH1989PTC051234</span>
          <div className="footer-socials">
            <a href="#">LinkedIn ↗</a>
            <a href="#">Instagram ↗</a>
            <a href="#">Download Brochure ↓</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
