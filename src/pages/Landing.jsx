import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';
import GhostButton from '@/components/ui/GhostButton';
import Card from '@/components/ui/Card';
import CardGrid from '@/components/ui/CardGrid';
import MarqueeStrip from '@/components/ui/MarqueeStrip';

export default function Landing() {
  return (
    <div>
      <section>
        <div className="mx-auto max-w-[900px] px-6 lg:px-10 py-14 lg:py-20">
          <div className="font-mono text-xs tracking-widest text-accent mb-6">
            v0.1.0-alpha // currently impossible // deeply aspirational
          </div>
          <h1 className="font-heading text-7xl sm:text-8xl lg:text-9xl leading-[0.85] tracking-tight">
            serverization
          </h1>
          <p className="mt-8 text-sm lg:text-base text-accent leading-relaxed ">
            become one with your one true love. the future of memorialization has been strangely unambitious, and yet somehow nobody has asked the only reasonable question. what if i became compute?
          </p>
        </div>
      </section>

      <Section>
        <MonoLabel>the current catalogue</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed  mb-8">
          we have become diamonds. we have become coral reefs. we have become forests. we have become fireworks. we have become vinyl records. we have become taxidermy. each is beautiful in its own right, and each is entirely insufficient.
        </p>
        <CardGrid cols={3}>
          <Card number="01" title="diamond" revealFooter footer="cannot expose an api.">
            pressure-treated carbon, extracted from biological remains, set into jewelry. beautiful. permanent. performs zero floating point operations across any measurable time horizon.
          </Card>
          <Card number="02" title="coral reef" revealFooter footer="cannot run linux.">
            remains mixed into concrete and deposited on the ocean floor. supports marine ecosystems. hosts no containerized workloads. no ssh access. no monitoring dashboard.
          </Card>
          <Card number="03" title="forest" revealFooter footer="cannot host minecraft.">
            remains buried beneath a sapling. the tree grows. photosynthesis occurs. no compute capacity. no api exposed. technically a carbon sink, which is nice but beside the point.
          </Card>
          <Card number="04" title="firework" revealFooter footer="no redundancy. no backups.">
            remains packed into a pyrotechnic shell. launched. exploded. uptime measured in seconds. no failover strategy. no grace period. a single burst of light and then darkness.
          </Card>
          <Card number="05" title="vinyl record" revealFooter footer="read-only medium.">
            remains pressed into a phonographic disc. plays music. cannot be written to. no version control. no branching. no merging. a frozen snapshot with no path forward.
          </Card>
          <Card number="06" title="taxidermy" revealFooter footer="terrible airflow.">
            remains preserved through chemical treatment. displayed in a home or office. no rack mount option. no cooling solution. no cable management. form over function in the most literal sense.
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <MonoLabel>the question</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed ">
          and yet somehow, despite centuries of human progress and an almost pathological need to preserve ourselves in increasingly creative formats, nobody has asked the only reasonable question. the question that any sufficiently motivated engineer would arrive at eventually, given enough time and a casual disregard for biological plausibility.
        </p>
        <p className="mt-8 font-heading text-3xl lg:text-5xl leading-tight">
          what if i became <span className="bg-accent/20 px-2">compute</span>?
        </p>
      </Section>

      <Section>
        <MonoLabel>silicon to silicon</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed ">
          ashes to ashes was appropriate for a time when humanity's greatest achievement was farming. today we build operating systems. today we manage infrastructure. today we understand that the difference between a monument and a machine is simply a matter of whether the thing in question is doing useful work. this website proposes a more modern farewell — not a stone in a field, but a node in a rack, quietly participating in the infrastructure that keeps the lights on.
        </p>
        <TerminalQuote>
          from silicon you came.<br />
          to silicon you shall return.
        </TerminalQuote>
      </Section>

      <Section>
        <MonoLabel>the vision</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed  mb-8">
          death is inevitable. downtime is optional. instead of preserving the body as an object to be viewed, preserve it as infrastructure to be used. the shift is not from life to death, but from operator to infrastructure — from the person who runs the machine to the machine itself.
        </p>
        <CardGrid cols={3}>
          <Card title="not a monument">
            a machine. something that runs, that hums, that does work. not a thing to be visited and admired, but a thing to be relied upon.
          </Card>
          <Card title="not a grave">
            a rack. a standardized, mountable, serviceable enclosure. something with a serial number and a maintenance schedule.
          </Card>
          <Card title="not a memorial">
            a node. a participant in a larger system. something with an ip address and a purpose, not just a name and a date.
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <MonoLabel>final form</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed ">
          every engineer eventually asks the same question: how do i optimize this. serverization simply extends that question to its logical conclusion. your body has always been temporary. your uptime doesn't have to be aesthetically disappointing. the oldest human instinct is preservation. the newest human instinct is version control. serverization is where they meet.
        </p>
      </Section>

      <Section>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <GhostButton to="/concept">achieve final form</GhostButton>
          <GhostButton to="/manifesto">read the whitepaper</GhostButton>
        </div>
      </Section>

      <MarqueeStrip>become compute</MarqueeStrip>
    </div>
  );
}