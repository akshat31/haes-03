import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV } from '../data/content.js';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const current = NAV.find((n) => n.path === location.pathname)?.label ?? 'Home';

  const go = (path) => {
    navigate(path);
  };

  return (
    <>
      <header>
        <div className="wrap nav-row">
          <button className="mark" onClick={() => go('/')}>
            <span className="dot" />
            HaeS Institute
          </button>
          <div className="nav-right">
            <span className="current-label">{current}</span>
            <button className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={18} /> Menu
            </button>
          </div>
        </div>
      </header>

      <div className={`overlay-menu ${menuOpen ? 'open' : ''}`}>
        <div className="overlay-top wrap">
          <button className="mark light" onClick={() => go('/')}>
            <span className="dot" />
            HaeS Institute
          </button>
          <button className="menu-btn light" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="overlay-links wrap">
          {NAV.map((n, i) => (
            <button
              key={n.id}
              className={`overlay-link ${location.pathname === n.path ? 'active' : ''}`}
              style={{ transitionDelay: menuOpen ? `${i * 35}ms` : '0ms' }}
              onClick={() => go(n.path)}
            >
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              {n.label}
            </button>
          ))}
        </nav>
        <div className="overlay-bottom wrap">
          <span>info@haes-institute.com</span>
          <span className="dim">Frankfurt am Main</span>
        </div>
      </div>
    </>
  );
}
