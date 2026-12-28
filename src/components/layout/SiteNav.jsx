import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'concept', path: '/concept' },
  { label: 'methods', path: '/methods' },
  { label: 'philosophy', path: '/philosophy' },
  { label: 'faq', path: '/faq' },
  { label: 'manifesto', path: '/manifesto' },
  { label: 'note', path: '/authorsnote' },
  { label: 'about', path: '/about' },
  { label: 'contact', path: '/contact' },
];

export default function SiteNav() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between">
        <Link
          to="/"
          className="font-mono text-xs sm:text-sm tracking-widest text-foreground hover:text-accent transition-colors whitespace-nowrap"
        >
          serverize
        </Link>
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-mono text-[10px] sm:text-xs tracking-wider transition-colors whitespace-nowrap ${
                location.pathname === link.path
                  ? 'text-foreground'
                  : 'text-accent hover:text-foreground'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="h-px bg-border w-full">
        <div
          className="h-full bg-foreground"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </nav>
  );
}