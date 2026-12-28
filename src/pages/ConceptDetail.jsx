import { useParams, Link } from 'react-router-dom';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';
import ConceptChips from '@/components/ui/ConceptChips';
import { CONCEPTS, RECURRING_THEME } from '@/data/concepts';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function ConceptDetail() {
  const { slug } = useParams();
  const index = CONCEPTS.findIndex((c) => c.slug === slug);
  const concept = CONCEPTS[index];

  if (!concept) {
    return (
      <div className="mx-auto max-w-[700px] px-6 lg:px-10 py-20">
        <p className="font-mono text-sm text-accent mb-4">concept not found.</p>
        <Link to="/manifesto" className="font-mono text-xs text-foreground underline">
          ← back to manifesto
        </Link>
      </div>
    );
  }

  const prev = index > 0 ? CONCEPTS[index - 1] : null;
  const next = index < CONCEPTS.length - 1 ? CONCEPTS[index + 1] : null;
  const epigraph = RECURRING_THEME[index % RECURRING_THEME.length];

  return (
    <div>
      <PageHeader label={`concept ${concept.label}`} title={concept.title} />

      <Section>
        <Link
          to="/manifesto"
          className="group inline-flex items-center gap-2 font-mono text-xs text-accent hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
          back to manifesto
        </Link>
      </Section>

      <Section>
        <TerminalQuote>{epigraph}</TerminalQuote>
      </Section>

      {concept.sections.map((section, i) => (
        <Section key={i}>
          <div className="text-sm lg:text-base leading-relaxed space-y-3">
            {section.split('\n\n').filter(Boolean).map((para, j) => (
              <p key={j}>{para}</p>
            ))}
          </div>
        </Section>
      ))}

      {concept.slug === 'memorial-semiconductor' && (
        <Section>
          <MonoLabel>the memorial semiconductor</MonoLabel>
          <div className="space-y-6">
            {RECURRING_THEME.map((quote, i) => (
              <TerminalQuote key={i}>{quote}</TerminalQuote>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <div className="flex justify-between items-center border-t border-border pt-6">
          {prev ? (
            <Link
              to={`/manifesto/${prev.slug}`}
              className="group inline-flex items-center gap-2 font-mono text-xs text-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
              <span>{prev.title}</span>
            </Link>
          ) : (
            <div />
          )}
          <span className="font-mono text-[10px] text-accent">
            {concept.label} / {String(CONCEPTS.length).padStart(2, '0')}
          </span>
          {next ? (
            <Link
              to={`/manifesto/${next.slug}`}
              className="group inline-flex items-center gap-2 font-mono text-xs text-foreground hover:text-accent transition-colors"
            >
              <span>{next.title}</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </Section>

      <Section>
        <MonoLabel>all concepts</MonoLabel>
        <ConceptChips concepts={CONCEPTS} />
      </Section>
    </div>
  );
}