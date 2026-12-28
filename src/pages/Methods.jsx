import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';
import Card from '@/components/ui/Card';
import CardGrid from '@/components/ui/CardGrid';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Methods() {
  return (
    <div>
      <PageHeader label="methods" title="methods" />

      <Section>
        <MonoLabel>proposed working concepts</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          serverization is, to be clear, not possible. but impossibility has never stopped anyone from sketching the architecture. below is the current catalogue of proposed working concepts — ideas we are actively thinking about, debating, and occasionally arguing over. none of them work yet. one of them, though, is closer to a plan than a daydream.
        </p>
      </Section>

      <Section>
        <CardGrid cols={1}>
          <Card number="01" title="the memorial semiconductor" revealFooter footer="currently being thought about.">
            the proposal: that the silicon which spent a lifetime passing through human hands — wafers, dies, packages, pins — might receive those same remains in return. not as symbolism, but as substrate. carbon to carbon, etched, doped, and sealed into a die that still computes. the closest thing we have to a working concept, in the sense that a drawing on a napkin is closer to a building than a wish is.
            <div className="mt-4">
              <Link to="/build" className="font-mono text-xs text-accent hover:text-foreground inline-flex items-center gap-1">
                read the concept <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <TerminalQuote>
          one proposed working concept.<br />one napkin.<br />one semiconductor.
        </TerminalQuote>
        <p className="text-sm lg:text-base leading-relaxed">
          other concepts are, at this stage, either too far from plausibility to dignify with a name, or too close to plagiarism of existing memorial formats to count as original. we will list them here when they earn a row.
        </p>
      </Section>
    </div>
  );
}