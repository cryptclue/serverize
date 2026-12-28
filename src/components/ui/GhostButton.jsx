import { Link } from 'react-router-dom';

export default function GhostButton({ to, children }) {
  const baseClass =
    'inline-block border border-foreground px-8 py-3 font-mono text-xs tracking-widest text-foreground hover:bg-foreground hover:text-background';

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {children}
      </Link>
    );
  }

  return null;
}