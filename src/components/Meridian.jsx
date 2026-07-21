export default function Meridian({ className = '', spin = 'spin-slow' }) {
  return (
    <svg className={`meridian-svg ${spin} ${className}`} viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="94" />
      <circle cx="100" cy="100" r="62" />
      <ellipse cx="100" cy="100" rx="94" ry="36" />
      <ellipse cx="100" cy="100" rx="94" ry="64" />
      <ellipse cx="100" cy="100" rx="36" ry="94" />
      <ellipse cx="100" cy="100" rx="64" ry="94" />
    </svg>
  );
}
