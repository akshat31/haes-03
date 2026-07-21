import Reveal from './Reveal.jsx';
import Meridian from './Meridian.jsx';

export function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}

export function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

export function PageHead({ eyebrow, title, intro }) {
  return (
    <div className="page-head">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={80}>
        <h1>{title}</h1>
      </Reveal>
      {intro && (
        <Reveal delay={160}>
          <p className="lead">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export function PageWrap({ children }) {
  return (
    <section className="page-section">
      <div className="wrap narrow">{children}</div>
    </section>
  );
}

export function QuoteBlock({ quote }) {
  return (
    <section className="quote-section">
      <Meridian spin="spin-slow" />
      <div className="wrap">
        <Reveal>
          <blockquote>
            {quote}
            <cite>— HaeS Institute</cite>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
