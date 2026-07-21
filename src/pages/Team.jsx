import { Users } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { TEAM } from '../data/content.js';

export default function Team() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Team Management"
        title="The people behind HaeS"
        intro="HaeS is run by a small, senior team, each responsible for one core area of the institute, supported by an international faculty of coaches and researchers."
      />
      <div className="team-grid">
        {TEAM.map((t, i) => (
          <Reveal key={t.role} delay={i * 60}>
            <div className="team-card">
              <Users size={20} color="var(--brass)" strokeWidth={1.6} />
              <h3>{t.role}</h3>
              <p>{t.focus}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageWrap>
  );
}
