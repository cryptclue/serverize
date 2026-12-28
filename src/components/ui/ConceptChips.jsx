import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ConceptChips({ concepts, basePath = '/manifesto' }) {
  return (
    <div className="flex flex-wrap gap-2">
      {concepts.map((concept) => (
        <Link
          key={concept.slug}
          to={`${basePath}/${concept.slug}`}
          className="group inline-flex items-center gap-2 border border-border px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-foreground hover:bg-muted/20"
        >
          <span className="text-accent group-hover:text-foreground">{concept.label}</span>
          <span>{concept.title}</span>
          <ArrowUpRight className="w-3 h-3 text-foreground/30 group-hover:text-foreground transition-colors" />
        </Link>
      ))}
    </div>
  );
}