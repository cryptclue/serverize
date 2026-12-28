import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';
import Card from '@/components/ui/Card';
import CardGrid from '@/components/ui/CardGrid';
import MarqueeStrip from '@/components/ui/MarqueeStrip';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

function FlowNode({ step, title, children, variant = 'default' }) {
  const styles = {
    default: 'border-border',
    final: 'border-foreground bg-foreground'
  };
  return (
    <div className={`border ${styles[variant]} p-5 max-w-[480px] mx-auto w-full`}>
      {step &&
      <div className={`font-mono text-xs mb-2 ${variant === 'final' ? 'text-background/50' : 'text-accent'}`}>
          {step}
        </div>
      }
      <h3 className={`font-mono text-sm tracking-wide mb-2 ${variant === 'final' ? 'text-background' : 'text-foreground'}`}>
        {title}
      </h3>
      {children &&
      <p className={`font-mono text-xs leading-relaxed ${variant === 'final' ? 'text-background/70' : 'text-foreground/60'}`}>
          {children}
        </p>
      }
    </div>);
}

function Connector() {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="w-px h-6 bg-border" />
      <div className="text-accent text-[8px] leading-none">▼</div>
    </div>);
}

function ServerogenicsTerm() {
  return (
    <span className="relative inline group">
      <span className="border-b border-dotted border-foreground">theoretical serverogenics</span>
      <sup className="ml-0.5 text-accent">
        <ArrowUpRight className="w-3 h-3 inline-block" />
      </sup>
      <span className="absolute left-0 bottom-full mb-2 bg-white text-foreground text-xs font-mono p-3 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 max-w-[260px] z-50 leading-relaxed normal-case">
        the entirely fictional academic discipline concerned with the theoretical conversion of biological remains into semiconductor infrastructure. not to be confused with actual science.
      </span>
    </span>
  );
}

export default function About() {
  return (
    <div>
      <PageHeader label="about" title="about" />

      <Section>
        <p className="text-sm lg:text-base leading-relaxed">
          the future of end-of-life planning for people who looked at a server rack and went "wife". currently impossible. deeply aspirational. we have taxidermy. we have memorial diamonds. we have coral reef memorials. we have tree pods. we have vinyl records pressed from ash. we have fireworks loaded with remains. we have eagle scouts scattering you over a football stadium. and yet somehow, despite centuries of human progress and an almost pathological need to preserve ourselves in increasingly creative formats, there exists no dignified pathway to becoming compute. no pipeline. no subscription tier. no documentation. this is a tragedy. this is the gap we are not filling, because we cannot, because it is not real. but the dream is real. and the dream is: me become server.
        </p>
      </Section>

      <Section>
        <MonoLabel>what is serverization?</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          serverization is the entirely hypothetical, completely impossible, spiritually compelling concept of converting one's corporeal remains into useful computational infrastructure. not uploading consciousness. not immortality. not ai. just... me become server. the body is temporary. uptime is forever.
        </p>
        <p className="text-sm lg:text-base leading-relaxed mt-4">
          so one could define serverization as the process in the field of <ServerogenicsTerm /> through which, after their death, one's corporeal form left behind is made one with their true love for compute and forever immortalized in the form of a semiconductor.
        </p>
      </Section>

      <Section>
        <div className="flex flex-col lg:flex-row gap-4 lg:items-end">
          <div className="flex flex-col gap-4 lg:w-[58%] w-full">
            <div className="group border border-border p-6 flex items-center justify-between gap-4 transition-colors hover:bg-muted/20 hover:border-foreground">
              <div>
                <h3 className="font-mono text-xs tracking-wider font-medium text-foreground mb-3">guiding philosophy</h3>
                <p className="font-mono text-sm leading-relaxed text-foreground/70">ashes to ashes.<br />dust to dust.<br />silicon you were, and to silicon you shall return.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-foreground/30 group-hover:text-foreground group-hover:translate-x-1 transition-all shrink-0" />
            </div>
            <div className="group border border-border p-6 flex items-center justify-between gap-4 transition-colors hover:bg-muted/20 hover:border-foreground">
              <div>
                <h3 className="font-mono text-xs tracking-wider font-medium text-foreground mb-3">mission statement</h3>
                <p className="font-mono text-sm leading-relaxed text-foreground/70">the body is temporary.<br />uptime is forever.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-foreground/30 group-hover:text-foreground group-hover:translate-x-1 transition-all shrink-0" />
            </div>
          </div>
          <div className="lg:w-[42%] w-full">
            <img
              src="https://media.base44.com/images/public/6a5378653654c34527c44045/0aaca1ae9_image.png"
              alt="retro illustration of a person at a computer terminal"
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section>
        <MonoLabel>vision</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          imagine attending a memorial service. the room is quiet. mourners in black. someone has brought a casserole. there are no flowers. instead, someone quietly wheels in a 42u rack on casters — the kind with cable management arms, redundant power supplies, and a small label that reads "do not unplug." it hums faintly. a small child points. the officiant clears their throat.
        </p>
        <TerminalQuote>
          "today we celebrate the successful deployment of our beloved."
        </TerminalQuote>
        <p className="text-sm lg:text-base leading-relaxed">
          everyone nods respectfully. someone checks the indicator lights. green across the board. the deployment was clean. there will be a reception with refreshments and a q&a about resource allocation.
        </p>
      </Section>

      <Section>
        <MonoLabel>core values</MonoLabel>
        <CardGrid cols={4}>
          <Card title="environmentally questionable" overlayFooter footer="probably." className="min-h-[80px]">
          </Card>
          <Card title="emotionally fulfilling" overlayFooter footer="absolutely." className="min-h-[80px]">
          </Card>
          <Card title="scientifically possible" overlayFooter footer="currently no." className="min-h-[80px]">
          </Card>
          <Card title="funny" overlayFooter footer="extremely." className="min-h-[80px]">
          </Card>
        </CardGrid>
      </Section>

      <Section>
        <MonoLabel>comparison</MonoLabel>
        <div className="overflow-x-auto">
          <table className="text-sm w-full">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th className="text-left py-3 pr-4 font-normal">option</th>
                <th className="text-left py-3 pr-4 font-normal">photosynthesis</th>
                <th className="text-left py-3 pr-4 font-normal">virtualization</th>
                <th className="text-left py-3 font-normal">rack mountable</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-muted/10 transition-colors">
                <td className="py-3 pr-4">tree</td>
                <td className="py-3 pr-4">yes</td>
                <td className="py-3 pr-4">no</td>
                <td className="py-3">no</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/10 transition-colors">
                <td className="py-3 pr-4">diamond</td>
                <td className="py-3 pr-4">no</td>
                <td className="py-3 pr-4">no</td>
                <td className="py-3">no</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/10 transition-colors">
                <td className="py-3 pr-4">coral reef</td>
                <td className="py-3 pr-4">yes-ish</td>
                <td className="py-3 pr-4">no</td>
                <td className="py-3">difficult</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/10 transition-colors">
                <td className="py-3 pr-4">taxidermy</td>
                <td className="py-3 pr-4">definitely not</td>
                <td className="py-3 pr-4">no</td>
                <td className="py-3">awkward</td>
              </tr>
              <tr className="border-b border-border bg-muted/15">
                <td className="py-3 pr-4 font-medium">serverization</td>
                <td className="py-3 pr-4 font-medium">hopefully</td>
                <td className="py-3 pr-4 font-medium">yes</td>
                <td className="py-3 font-medium">ideally</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <MonoLabel>roadmap</MonoLabel>
        <div className="mt-6">
          <FlowNode step="01" title="phase 1: invent impossible science">
            we begin where all great projects begin: with a complete disregard for what is possible. the foundational research does not exist. the foundational research cannot exist. we are undeterred.
          </FlowNode>
          <Connector />
          <FlowNode step="02" title="phase 2: obtain ethics approval">
            this may take a while. several review boards will need to be convinced. several review boards will not be convinced. we will form new review boards. they will also not be convinced.
          </FlowNode>
          <Connector />
          <FlowNode step="03" title="phase 3: begin pilot production">
            once the impossible is made possible and the ethics boards are satisfied (they will not be), we move to small-batch deployment. test units. beta testers. controlled environments. telemetry. lots of telemetry.
          </FlowNode>
          <Connector />
          <FlowNode step="04" title="phase 4: achieve final form" variant="final">
            the deployment was clean. uptime is 99.99%. there will be a reception.
          </FlowNode>
        </div>
      </Section>

      <Section>
        <MonoLabel>our philosophy</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          people often ask, "what do you want people to remember you for?" a difficult question. we instead ask, "what do you want your cooling solution to be?" this is not a deflection. it is a reframe. the question of how you are remembered and the question of how you are cooled are, in this framework, the same question.
        </p>
      </Section>

      <Section>
        <MonoLabel>small print</MonoLabel>
        <p className="text-xs leading-relaxed text-accent">
          no consciousness would be uploaded. no souls would be containerized. no grandmothers would be deployed to production. this website advocates only for the whimsical concept of "becoming compute" in the same way someone might whimsically wish to become a tree after death. any resemblance to actual biotechnology is purely coincidental, deeply hypothetical, and several nobel prizes away.
        </p>
      </Section>

      <MarqueeStrip>achieve the final form</MarqueeStrip>
    </div>
  );
}