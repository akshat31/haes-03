import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight, Compass, BookOpen, Users, ShieldCheck } from 'lucide-react';
import Meridian from '../components/Meridian.jsx';
import Reveal from '../components/Reveal.jsx';
import { Eyebrow, QuoteBlock } from '../components/Bits.jsx';
import { NAV, AREAS, QUOTE } from '../data/content.js';

const ICONS = { Compass, BookOpen, Users, ShieldCheck };

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <Meridian className="small" spin="spin-slow-rev" />
        <Meridian className="big" />
        <div className="wrap hero-inner">
          <Eyebrow>Hanna Advanced Education Solutions · Frankfurt am Main</Eyebrow>
          <h1 className="hero-title">
            Leadership for the <em>AI era</em>, educated across borders.
          </h1>
          <p>
            We inspire and develop global leaders for a changing world — pairing executive coaching,
            international research, and talent development with a human-centered view of what
            leadership now requires.
          </p>
          <button className="btn-primary" onClick={() => navigate('/about-us')}>
            Discover About Us <ArrowRight size={15} />
          </button>
          <div className="coords">
            <div>
              <strong>4</strong>core practice areas
            </div>
            <div>
              <strong>Global</strong>executive network
            </div>
            <div>
              <strong>2026</strong>research agenda, ethical AI
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <Eyebrow>Our Focus</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2>Four disciplines, one direction</h2>
            </Reveal>
            <Reveal delay={140}>
              <p>
                HaeS works at the intersection of executive development, applied research, and
                international education — built for leaders navigating rapid technological and
                cultural change.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="areas">
          <div className="wrap area-wrap">
            <div className="area-grid">
              {AREAS.map((a, i) => {
                const Icon = ICONS[a.icon];
                return (
                  <Reveal key={a.title} delay={i * 70}>
                    <div className="area-card">
                      <Icon size={22} strokeWidth={1.6} color="var(--brass)" />
                      <div className="tag">{a.tag}</div>
                      <h3>{a.title}</h3>
                      <p>{a.body}</p>
                      <button className="go" onClick={() => navigate(a.path)}>
                        Learn more <ChevronRight size={13} />
                      </button>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <QuoteBlock quote={QUOTE} />

      <section>
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <Eyebrow>Where to next</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2>Explore HaeS</h2>
            </Reveal>
          </div>
          <div className="link-grid">
            {NAV.filter((n) => n.id !== 'home').map((n, i) => (
              <Reveal key={n.id} delay={i * 40}>
                <button className="link-tile" onClick={() => navigate(n.path)}>
                  <span>{n.label}</span>
                  <ArrowUpRight size={16} />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
