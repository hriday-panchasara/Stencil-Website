const LOGOS = [
  { src: '/assets/client-logos/Wipro_Secondary Logo_Color_RGB.png', alt: 'Wipro' },
  { src: '/assets/client-logos/Nokia-Logo.wine.png', alt: 'Nokia' },
  { src: '/assets/client-logos/Tech-mahindra-logo.png', alt: 'Tech Mahindra' },
  { src: '/assets/client-logos/Abbott.png', alt: 'Abbott' },
  { src: '/assets/client-logos/Marriott_International-Logo.wine.png', alt: 'Marriott International' },
  { src: '/assets/client-logos/ICICIPrudentialLifeInsurancejp.jpeg', alt: 'ICICI Prudential' },
  { src: '/assets/client-logos/Tata-logo.png', alt: 'Tata' },
  { src: '/assets/client-logos/Fortis Hospitals Logo Vector.png', alt: 'Fortis Hospitals' },
  { src: '/assets/client-logos/Johnson-Johnson-Logo.jpg', alt: 'Johnson & Johnson' },
  { src: '/assets/client-logos/mercedes-benz-seeklogo.png', alt: 'Mercedes-Benz' },
];

const marquee = [...LOGOS, ...LOGOS];

export default function Clients() {
  return (
    <section className="clients" id="clients">
      <div className="clients-head">
        <div>
          <div className="sec-label">Clientele</div>
          <h2 className="clients-title">In good company.</h2>
        </div>
      </div>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {marquee.map((logo, i) => (
            <div key={i} className="marquee-pill">
              <img src={logo.src} alt={logo.alt} className="marquee-logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
