import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap, Badge } from '../components/Bits.jsx';

export default function About() {
  const navigate = useNavigate();

  return (
    <PageWrap>
      <PageHead
        eyebrow="About Us"
        title="Educating leaders for a world in motion"
        intro="HaeS — Hanna Advanced Education Solutions — inspires and develops global leaders for a changing world. Headquartered in Frankfurt am Main, we work at the intersection of executive coaching, international research, and talent development, guided by a human-centered view of leadership in the AI era."
      />
      <div className="badge-row">
        <Reveal delay={0}>
          <Badge>Frankfurt-based</Badge>
        </Reveal>
        <Reveal delay={60}>
          <Badge>Globally networked</Badge>
        </Reveal>
        <Reveal delay={120}>
          <Badge>Research-driven</Badge>
        </Reveal>
        <Reveal delay={180}>
          <Badge>AI-era focused</Badge>
        </Reveal>
      </div>
      <Reveal>
        <div className="prose">
          <h3>Why HaeS exists</h3>
          <p>
            Traditional leadership development was built for a slower, more predictable world. HaeS
            was founded on a different premise: that the next generation of leaders needs to be as
            fluent in technology and cross-cultural nuance as they are in strategy — and that this
            fluency has to be taught deliberately, not absorbed by accident.
          </p>
          <p>
            HaeS is led by Dr. Phuong Nguyen together with an international faculty of coaches,
            researchers, and advisors, working across executive coaching, applied research, and
            talent development.
          </p>
        </div>
      </Reveal>
      <Reveal>
        <div className="cta-row">
          <button className="btn-secondary" onClick={() => navigate('/our-positioning')}>
            Read our positioning <ArrowRight size={14} />
          </button>
          <button className="btn-secondary" onClick={() => navigate('/our-team-management')}>
            Meet the team <ArrowRight size={14} />
          </button>
        </div>
      </Reveal>
    </PageWrap>
  );
}
