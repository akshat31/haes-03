import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { SERVICES } from '../data/content.js';

export default function Services() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Premium Services"
        title="Engagements built around your context"
        intro="Every engagement starts from a real situation, not a fixed package. These are the five areas we work in most often."
      />
      <div className="service-list">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 60}>
            <div className="service-row">
              <div className="service-tag">{s.tag}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageWrap>
  );
}
