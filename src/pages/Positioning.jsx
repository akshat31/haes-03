import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';
import { QUOTE } from '../data/content.js';

export default function Positioning() {
  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Positioning"
        title="Between rigor and humanity"
        intro="HaeS sits deliberately between two worlds that are usually kept apart: the discipline of academic research and the practical, personal work of coaching a leader through a hard decision."
      />
      <Reveal>
        <blockquote className="inline-quote">{QUOTE}</blockquote>
      </Reveal>
      <Reveal>
        <div className="prose">
          <h3>A bridge, not a category</h3>
          <p>
            We are not a business school, a therapy practice, or a think tank — though our work
            borrows discipline from all three. Every program combines evidence from cross-cultural
            and organizational psychology with the lived reality of operating across markets,
            languages, and management styles.
          </p>
          <p>
            As AI reshapes how decisions get made, we position leadership development as the human
            counterweight: judgment, resilience, and cross-cultural awareness that no model can
            substitute for.
          </p>
        </div>
      </Reveal>
    </PageWrap>
  );
}
