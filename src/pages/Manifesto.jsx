import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';
import ConceptChips from '@/components/ui/ConceptChips';
import { CONCEPTS } from '@/data/concepts';

export default function Manifesto() {
  return (
    <div>
      <PageHeader label="manifesto" title="the manifesto" />

      <Section>
        <MonoLabel>manifesto</MonoLabel>
        <div className="text-sm lg:text-base leading-relaxed space-y-4">
          <p>
            civilization advances because someone eventually asks a question ridiculous enough that everyone laughs before accidentally building it. flight. electricity. the internet. reusable rockets. all sounded unreasonable. all were built anyway. the laughter always comes first. the engineering always comes after.
          </p>
          <p>
            serverization merely asks us to consider whether memorialization has perhaps remained suspiciously analog. history belongs to those willing to replace nouns with better nouns. grave becomes rack. flowers become monitoring dashboards. visitation becomes latency. mourning becomes maintenance windows. silence becomes fans.
          </p>
        </div>
        <TerminalQuote>
          from silicon you came.<br />
          to silicon you shall return.
        </TerminalQuote>
      </Section>

      <Section>
        <MonoLabel>the concepts</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed mb-6">
          the manifesto expands into a constellation of smaller ideas. each one examines a facet of the same question — what it means to become infrastructure, and why that might not be as strange as it sounds.
        </p>
        <ConceptChips concepts={CONCEPTS} />
        <TerminalQuote>
          every civilization has a memorial material. ours may simply be silicon.
        </TerminalQuote>
      </Section>
    </div>
  );
}