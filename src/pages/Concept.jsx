import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import Card from '@/components/ui/Card';
import CardGrid from '@/components/ui/CardGrid';

export default function Concept() {
  return (
    <div>
      <PageHeader label="concept" title="the process" />

      <Section>
        <p className="text-sm lg:text-base leading-relaxed ">
          serverization is a five-stage process covering the full lifecycle from biological remains to active computational infrastructure. each stage is intentionally left partially open to future materials science, because history repeatedly demonstrates that humanity invents the engineering after inventing the idea. what follows is the conceptual framework, not the implementation manual.
        </p>
      </Section>

      <Section>
        <MonoLabel>the five stages</MonoLabel>
        <CardGrid cols={3}>
          <Card number="01" title="preservation">
            responsibly prepare biological remains using techniques that prioritize long-term material stability. the exact implementation is intentionally left open to future materials science. history repeatedly demonstrates that humanity invents the engineering after inventing the idea.
          </Card>
          <Card number="02" title="substrate">
            convert preserved material into an engineered composite suitable for structural computational applications. wood became paper. sand became silicon. humanity has always enjoyed unreasonable material science projects.
          </Card>
          <Card number="03" title="compute">
            allow descendants to allocate workloads. not because consciousness survives. because idle hardware is sad. a node that runs is a node that contributes.
          </Card>
          <Card number="04" title="maintenance">
            all things degrade. all things deserve firmware updates. entropy is not a design philosophy — it is a problem to be patched.
          </Card>
          <Card number="05" title="legacy">
            when a server eventually reaches end of life, it contributes material toward future serverization projects. the circle of compute continues. nothing is wasted. everything is repurposed.
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <MonoLabel>architecture — proposed rack layout</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed  mb-8">
          the proposed cabinet layout integrates compute nodes with family members in a standard rack. this design allows for efficient resource allocation, simplified maintenance access, and significantly easier family gathering diagrams. holiday dinners become status meetings. everyone is, technically, present.
        </p>
        <pre className="text-sm leading-loose p-8 border border-border bg-muted/20 overflow-x-auto">
{`cabinet 07
────────────────────
  compute node
  compute node
  grandpa
  compute node
  load balancer
  aunt maya
  network switch
────────────────────`}
        </pre>
        <p className="text-sm lg:text-base leading-relaxed  mt-8">
          family gatherings become significantly easier to diagram. resource allocation becomes a family discussion. bandwidth disputes replace inheritance disputes. the will now includes an ipam plan.
        </p>
      </Section>

      <Section>
        <MonoLabel>architecture — concerns</MonoLabel>
        <CardGrid cols={2}>
          <Card title="cooling">
            air. liquid. future methods. please do not overclock relatives. thermal management is a dignity issue, not just an engineering one.
          </Card>
          <Card title="redundancy">
            raid exists for a reason. family trees should probably learn from this. a single point of failure in a family line is a genealogical incident, not an engineering decision.
          </Card>
          <Card title="availability">
            the ideal obituary should include uptime statistics. descendants deserve to know whether their ancestors are responding to requests within acceptable latency bounds.
          </Card>
          <Card title="backups">
            memories belong in people. configurations belong in git. the separation is important. do not confuse the two. do not attempt to restore a person from a config file.
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <MonoLabel>ethics</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed  mb-8">
          serverization raises ethical questions. we have thought about some of them. we have intentionally not thought about others. what follows is the subset we are willing to commit to paper, presented without apology and without the pretense that this list is complete.
        </p>
        <CardGrid cols={2}>
          <Card title="consent">
            serverization is opt-in. grandma cannot accidentally become kubernetes. the deployment pipeline requires explicit, documented, notarized consent. there will be no surprise migrations.
          </Card>
          <Card title="dignity">
            nothing in this proposal requires the abandonment of dignity. people deserve respect. servers also deserve cable management. both statements can coexist without contradiction.
          </Card>
          <Card title="religion">
            this proposal makes no claims regarding souls. those remain somebody else's department. our jurisdiction ends at hardware. we build the rack. what happens above the rack is not our concern.
          </Card>
          <Card title="consciousness">
            serverization does not claim consciousness transfer. that is an entirely different engineering problem. we are currently occupied with becoming aesthetically pleasing infrastructure. please stay on topic.
          </Card>
          <Card title="sustainability">
            the average cemetery stores memories. the average server stores memories and docker images. there are efficiency gains available here that nobody has bothered to calculate because nobody has bothered to propose this until now.
          </Card>
        </CardGrid>
      </Section>
    </div>
  );
}