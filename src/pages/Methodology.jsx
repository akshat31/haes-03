import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { METHOD_STEPS } from '../data/content.js';

export default function Methodology() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Methodology"
        title="How we work"
        intro="A structured, five-stage process runs underneath every engagement — from a single coaching relationship to a multi-year research partnership."
      />
      <div className="method-list">
        {METHOD_STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 70}>
            <div className="method-row">
              <div className="method-n">{s.n}</div>
              <div className="method-line" />
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </PageWrap>
  );
}
