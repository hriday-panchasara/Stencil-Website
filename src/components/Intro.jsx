const HIGHLIGHTS = [
  '35+ years in practice',
  'Catering across India',
  'Registered in 14 states',
  'In-house ID, MEP, FFS, BMS, LVS',
  'ISO 9001 · 14001 · 45001 certified',
  'Customer-first, deadline-tight',
];

export default function Intro() {
  return (
    <section className="intro" id="about">
      <div className="sec-label">Overview</div>
      <div className="intro-grid">
        <div>
          <p className="intro-body">
            We are leading interior designers and turnkey contractors, specializing in fitouts and corporate interiors.
          </p>
          <div className="intro-small-grid">
            <p className="intro-small">
              Over 30 years, we have achieved eminence in creating sophisticated ambiences for a distinctive multifaceted client-community, ranging from Service, Healthcare, Insurance, Finance, Retail, Hospitality, Commercial to Business process outsourcing sectors.
            </p>
            <p className="intro-small">
              Our team is led by veteran interior design professionals having decades of versatile field experience in the interior design, contracting and allied operations. Together we pilot a well-balanced team of talents, specialising in diverse areas like project management, safety and quality assurance, financial planning to site supervision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
