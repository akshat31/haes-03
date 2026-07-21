import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHead, PageWrap } from '../components/Bits.jsx';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <PageWrap>
      <PageHead eyebrow="404" title="This page doesn't exist" intro="The page you're looking for may have moved or never existed." />
      <button className="btn-secondary" onClick={() => navigate('/')}>
        Back to home <ArrowRight size={14} />
      </button>
    </PageWrap>
  );
}
