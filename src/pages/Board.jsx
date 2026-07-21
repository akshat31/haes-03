import { Award } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { BOARD_FOCUS } from '../data/content.js';

export default function Board() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Executive Advisory Board"
        title="Guided by international expertise"
        intro="An advisory board of senior practitioners and academics reviews our methodology and research direction across five focus areas."
      />
      <div className="board-grid">
        {BOARD_FOCUS.map((b, i) => (
          <Reveal key={b.title} delay={i * 60}>
            <div className="board-card">
              <Award size={20} color="var(--brass)" strokeWidth={1.6} />
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="note">Board profiles and full biographies are available on request.</p>
      </Reveal>
    </PageWrap>
  );
}
