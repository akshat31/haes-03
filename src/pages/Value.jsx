import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { VALUES } from '../data/content.js';

export default function Value() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Value"
        title="What guides our work"
        intro="These are the standards we hold ourselves to, in a coaching room or a research partnership."
      />
      <div className="value-grid">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 60}>
            <div className="value-row">
              <div className="value-num">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </PageWrap>
  );
}
