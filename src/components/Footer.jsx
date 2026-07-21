import { useNavigate } from 'react-router-dom';
import { Mail, MapPin, Clock, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { NAV, CONTACT } from '../data/content.js';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer id="contact">
      <div className="wrap contact-grid">
        <div>
          <h3 className="foot-label">Visit</h3>
          <p>
            <MapPin size={14} /> {CONTACT.address}
          </p>

          <h3 className="foot-label" style={{ marginTop: 28 }}>
            Opening Hours
          </h3>
          {CONTACT.hours.map((h) => (
            <p key={h.day}>
              <Clock size={14} /> {h.day}: {h.time}
            </p>
          ))}

          <h3 className="foot-label" style={{ marginTop: 28 }}>
            Reach Us
          </h3>
          <p>
            <Mail size={14} />{' '}
            <a className="email" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </p>
          <div className="social-row">
            <a href={CONTACT.facebook} aria-label="Facebook">
              <Facebook size={15} />
            </a>
            <a href={CONTACT.linkedin} aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href={CONTACT.whatsapp} aria-label="WhatsApp">
              <MessageCircle size={15} />
            </a>
          </div>
        </div>

        <nav className="foot-nav">
          <h3 className="foot-label">Explore</h3>
          <div className="foot-links">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => navigate(n.path)}>
                {n.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
      <div className="wrap foot-bottom">
        <div className="mark small">HaeS Institute</div>
        <div className="dim">© 2026 HaeS — Hanna Advanced Education Solutions</div>
      </div>
    </footer>
  );
}
