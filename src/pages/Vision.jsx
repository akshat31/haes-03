import { Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';

const PILLARS = [
  { title: 'Clarity', body: 'Leaders who can think clearly when information is incomplete and the stakes are high.' },
  { title: 'Connection', body: 'Leadership that holds across cultures, time zones, and organizational boundaries.' },
  { title: 'Continuity', body: 'Institutions and careers built to outlast any single technological or economic cycle.' },
];

export default function Vision() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Vision"
        title="A world led with clarity, in the age of AI"
        intro="We envision a generation of leaders equipped not only with technical fluency but with the judgment, resilience, and cross-cultural awareness to lead responsibly as artificial intelligence reshapes work, education, and society."
      />
      <div className="pillar-grid">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <div className="pillar-card">
              <Sparkles size={20} color="var(--brass)" strokeWidth={1.6} />
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageWrap>
  );
}
