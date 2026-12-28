import { Link } from 'react-router-dom';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';
import { ArrowRight } from 'lucide-react';

export default function Build() {
  return (
    <div>
      <PageHeader label="build" title="the memorial semiconductor" />

      <Section>
        <MonoLabel>the concept</MonoLabel>
        <div className="text-sm lg:text-base leading-relaxed space-y-4">
          <p>
            every civilization eventually discovers a material it trusts with memory. stone carried inscriptions. paper carried literature. magnetic tape carried institutions. silicon now carries almost everything humanity collectively considers worth preserving. our conversations, photographs, research, friendships, archives, and entire economies already spend their lives passing through semiconductor junctions only a few nanometers wide. perhaps it should not surprise us that memorialization eventually begins drifting toward the same substrate. not because silicon is magical, but because civilization has quietly chosen it as the place where memory now lives.
          </p>
          <p>
            the memorial semiconductor is less a technology than a thought experiment. it asks whether future memorials should remain purely symbolic, or whether they might also become quietly participatory. traditional memorials preserve absence. a memorial semiconductor imagines preserving contribution instead. rather than existing solely as an object to visit, it becomes part of the infrastructure that continues serving others. not consciousness. not digital immortality. simply matter reorganized into something that remains useful. the distinction is important. the machine does not become the person. it merely continues the long tradition of humanity finding increasingly creative ways to give materials a second life.
          </p>
          <p>
            in many ways, the concept is simply an update to an old question. if people have become reefs, forests, diamonds, vinyl records, and memorial glass, why should the semiconductor be considered any stranger? every generation invents memorials that reflect the technologies it understands best. ours happens to build civilization out of silicon. perhaps the memorial stone of antiquity eventually becomes the memorial semiconductor of tomorrow. not because it is inevitable, but because it feels strangely consistent with the trajectory of everything else we have ever built.
          </p>
        </div>
      </Section>

      <Section>
        <TerminalQuote>
          every civilization has a memorial material. ours may simply be silicon.
        </TerminalQuote>
      </Section>

      <Section>
        <Link
          to="/how"
          className="group border border-border p-6 flex items-center justify-between gap-4 transition-colors hover:bg-muted/20 hover:border-foreground max-w-[480px] mx-auto w-full"
        >
          <div>
            <h3 className="font-mono text-xs tracking-wider font-medium text-foreground mb-2">the process</h3>
            <p className="font-mono text-xs leading-relaxed text-foreground/60">
              how one might theoretically become compute.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-foreground/30 group-hover:text-foreground group-hover:translate-x-1 transition-all shrink-0" />
        </Link>
      </Section>
    </div>
  );
}