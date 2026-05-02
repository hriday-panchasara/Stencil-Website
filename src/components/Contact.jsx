import { useState } from 'react';
import { STENCIL } from '../data';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-head">
          <div className="contact-label">(10) — Start a project</div>
          <div>
            <h2 className="contact-title">Tell us about<br />the <em>space</em>.</h2>
            <p className="contact-sub">
              A quick brief is enough to get started. We&apos;ll come back within one working day with a few questions and a sense of the path forward — at no obligation.
            </p>
          </div>
        </div>

        <div className="contact-body">
          <form className="contact-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
            <div className="contact-field">
              <label className="contact-flabel" htmlFor="f-name">Name</label>
              <input className="contact-input" id="f-name" type="text" placeholder="Riya Kapoor" required />
            </div>
            <div className="contact-field">
              <label className="contact-flabel" htmlFor="f-company">Company</label>
              <input className="contact-input" id="f-company" type="text" placeholder="Acme Pharma Pvt Ltd" />
            </div>
            <div className="contact-field">
              <label className="contact-flabel" htmlFor="f-email">Email</label>
              <input className="contact-input" id="f-email" type="email" placeholder="riya@acme.in" required />
            </div>
            <div className="contact-field">
              <label className="contact-flabel" htmlFor="f-phone">Phone</label>
              <input className="contact-input" id="f-phone" type="tel" placeholder="+91 98xxx xxxxx" />
            </div>
            <div className="contact-field field-full">
              <label className="contact-flabel" htmlFor="f-sector">Sector / Type</label>
              <input className="contact-input" id="f-sector" type="text" placeholder="e.g. R&D lab fitout, 12,000 sq ft, Pune" />
            </div>
            <div className="contact-field field-full">
              <label className="contact-flabel" htmlFor="f-msg">Brief</label>
              <textarea className="contact-textarea" id="f-msg" rows="3" placeholder="A few sentences on scope, timeline, and any constraints" />
            </div>
            <button type="submit" className={`contact-submit${submitted ? ' sent' : ''}`}>
              {submitted ? '✓ Brief received — we\'ll be in touch' : 'Send brief →'}
            </button>
          </form>

          <div className="contact-side">
            <div className="contact-block">
              <div className="contact-b-label">Speak with a project lead</div>
              <div className="contact-b-val">{STENCIL.phone}</div>
            </div>
            <div className="contact-block">
              <div className="contact-b-label">Email</div>
              <div className="contact-b-val">{STENCIL.email}</div>
            </div>
            <div className="contact-block">
              <div className="contact-b-label">Studio</div>
              <div className="contact-b-val">{STENCIL.address}</div>
            </div>
            <div className="contact-block">
              <div className="contact-b-label">Hours</div>
              <div className="contact-b-val">Mon–Sat · 09:30 – 19:00 IST</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
