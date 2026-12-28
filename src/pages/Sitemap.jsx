import { Link } from 'react-router-dom';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import { CONCEPTS } from '@/data/concepts';

const PAGES = [
  { label: 'home', path: '/' },
  { label: 'concept', path: '/concept' },
  { label: 'methods', path: '/methods' },
  { label: 'philosophy', path: '/philosophy' },
  { label: 'faq', path: '/faq' },
  { label: 'manifesto', path: '/manifesto' },
  { label: 'how', path: '/how' },
  { label: 'build', path: '/build' },
  { label: 'authors note', path: '/authorsnote' },
  { label: 'about', path: '/about' },
  { label: 'contact', path: '/contact' },
];

function SiteLink({ to, label, index }) {
  return (
    <Link
      to={to}
      className="group flex items-baseline gap-3 py-2 border-b border-border/60 hover:border-foreground transition-colors"
    >
      {index && <span className="font-mono text-[10px] text-accent w-6 shrink-0">{index}</span>}
      <span className="font-mono text-sm text-foreground group-hover:text-accent transition-colors">{label}</span>
      <span className="ml-auto font-mono text-[10px] text-accent/60 group-hover:text-foreground transition-colors truncate">{to}</span>
    </Link>
  );
}

export default function Sitemap() {
  return (
    <div>
      <PageHeader label="sitemap" title="sitemap" />

      <Section>
        <MonoLabel>every page</MonoLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
          {PAGES.map((p) => (
            <SiteLink key={p.path} to={p.path} label={p.label} />
          ))}
        </div>
      </Section>

      <Section>
        <MonoLabel>manifesto — concept subpages</MonoLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
          {CONCEPTS.map((c) => (
            <SiteLink key={c.slug} to={`/manifesto/${c.slug}`} label={c.title} index={c.label} />
          ))}
        </div>
      </Section>
    </div>
  );
}