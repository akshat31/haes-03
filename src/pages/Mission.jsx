import { useNavigate } from 'react-router-dom';
import { Target } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { PageHead, PageWrap } from '../components/Bits.jsx';

const PILLARS = [
  { title: 'Coach', body: 'Develop individual leaders through tailored, evidence-based coaching.', path: '/our-methodology' },
  { title: 'Research', body: 'Advance the science of education and leadership in the AI era.', path: '/our-premium-services' },
  { title: 'Connect', body: 'Build a global network of leaders who can operate across cultures.', path: '/about-us' },
  { title: 'Advise', body: 'Support the organizations and families around every leader we work with.', path: '/our-premium-services' },
];

export default function Mission() {
  const navigate = useNavigate();

  return (
    <PageWrap>
      <PageHead
        eyebrow="Our Mission"
        title="To inspire and develop global leaders for a changing world"
        intro="Our mission translates into four ongoing commitments — each one a core area of the institute."
      />
      <div className="pillar-grid four">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 70}>
            <button className="pillar-card clickable" onClick={() => navigate(p.path)}>
              <Target size={20} color="var(--brass)" strokeWidth={1.6} />
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </button>
          </Reveal>
        ))}
      </div>
    </PageWrap>
  );
}
