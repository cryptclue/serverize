import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import Card from '@/components/ui/Card';
import CardGrid from '@/components/ui/CardGrid';
import TerminalQuote from '@/components/ui/TerminalQuote';

export default function Philosophy() {
  return (
    <div>
      <PageHeader label="philosophy" title="the covenant" />

      <Section>
        <MonoLabel>philosophy</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed ">
          the oldest human instinct is preservation. the newest human instinct is version control. for centuries we attempted to preserve ourselves through statues, paintings, books, photographs and family names. each generation invented a slightly better serialization format. serverization simply proposes that we stop pretending marble is the peak of archival technology.
        </p>
      </Section>

      <Section>
        <MonoLabel>principles</MonoLabel>
        <CardGrid cols={3}>
          <Card title="ownership">
            a grave occupies land. a server occupies purpose. land is passive. compute participates. the difference between a memorial and a machine is whether the thing in question is doing useful work.
          </Card>
          <Card title="legacy">
            the average headstone performs zero floating point operations. this has historically been accepted without question. we challenge that assumption. a memorial that computes is a memorial that contributes.
          </Card>
          <Card title="participation">
            future memorials should not merely remember. they should contribute. your descendants should not visit you. they should ssh into you. the relationship changes from reverence to interaction.
          </Card>
          <Card title="grief">
            traditional memorialization asks people to bring flowers. serverization asks people to submit pull requests. grief becomes collaboration. mourning becomes maintenance. the dead remain active participants.
          </Card>
          <Card title="immortality">
            we reject magical thinking. we instead embrace scheduled maintenance. nothing lasts forever, but well-maintained infrastructure can last significantly longer than a marble statue in a cemetery.
          </Card>
          <Card title="proximity">
            perhaps the most enduring relationship many engineers ever have is not with a particular computer, but with computation itself. the final form is not of consciousness, but of proximity — matter remaining where it always belonged.
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <MonoLabel>scripture</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          from silicon you came. to silicon you shall return. the body is temporary. uptime is forever. ashes to ashes was appropriate for a time when humanity's greatest achievement was farming. today we build operating systems. today we manage infrastructure. today we understand that stillness is not the only form of peace.
        </p>
      </Section>

      <Section>
        <MonoLabel>engineering principles</MonoLabel>
        <CardGrid cols={3}>
          <Card title="principle one">
            measure twice. deploy once.
          </Card>
          <Card title="principle two">
            keep your documentation current. future archaeologists deserve a good readme.
          </Card>
          <Card title="principle three">
            always include references.md. even in death.
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <TerminalQuote>
          the body is temporary.<br />uptime is forever.
        </TerminalQuote>
      </Section>
    </div>
  );
}