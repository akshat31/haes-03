import { ArrowRight, Briefcase } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { ROLES, CONTACT } from '../data/content.js';

export default function Careers() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Careers"
        title="Karriere bei HaeS"
        intro="We're a small, international team working on how leadership gets taught in the AI era. If that sounds like your kind of problem, we'd like to hear from you."
      />
      <div className="roles-list">
        {ROLES.map((r, i) => (
          <Reveal key={r.title} delay={i * 60}>
            <div className="role-row">
              <div>
                <h3>{r.title}</h3>
                <p className="role-type">
                  <Briefcase size={13} /> {r.type}
                </p>
              </div>
              <a className="btn-secondary small" href={`mailto:${CONTACT.email}?subject=Application`}>
                Apply <ArrowRight size={13} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="note">Illustrative openings — write to us even if your role isn't listed above.</p>
      </Reveal>
    </PageWrap>
  );
}
