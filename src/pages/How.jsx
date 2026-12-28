import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import TerminalQuote from '@/components/ui/TerminalQuote';

function FlowNode({ step, title, children, variant = 'default' }) {
  const styles = {
    default: 'border-border',
    branch: 'border-border bg-muted/10',
    final: 'border-foreground bg-foreground',
  };
  return (
    <div className={`border ${styles[variant]} p-5 max-w-[480px] mx-auto w-full`}>
      {step && (
        <div className={`font-mono text-xs mb-2 ${variant === 'final' ? 'text-background/50' : 'text-accent'}`}>
          {step}
        </div>
      )}
      <h3 className={`font-mono text-sm tracking-wide mb-2 ${variant === 'final' ? 'text-background' : 'text-foreground'}`}>
        {title}
      </h3>
      {children && (
        <p className={`font-mono text-xs leading-relaxed ${variant === 'final' ? 'text-background/70' : 'text-foreground/60'}`}>
          {children}
        </p>
      )}
    </div>
  );
}

function Connector() {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="w-px h-6 bg-border" />
      <div className="text-accent text-[8px] leading-none">▼</div>
    </div>
  );
}

export default function How() {
  return (
    <div>
      <PageHeader label="how // hypothetical" title="the process" />

      <Section>
        <MonoLabel>disclaimer</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          the following is a thought experiment. it charts a hypothetical pipeline inspired by the memorial diamond industry — which extracts carbon from cremated remains and grows synthetic diamonds — and extends that logic to its absurd conclusion: building microchips. nothing here is real. nothing here is possible. the science does not exist. but the flowchart does.
        </p>
      </Section>

      <Section>
        <MonoLabel>flowchart</MonoLabel>
        <div className="mt-6">
          <FlowNode step="00 // inspiration" title="memorial diamonds">
            the existing process: carbon is extracted from cremated remains, subjected to extreme pressure and temperature (HPHT) or chemical vapor deposition (CVD), and crystallized into a synthetic diamond. a diamond that is you, technically. beautiful. permanent. computationally useless.
          </FlowNode>

          <Connector />

          <FlowNode step="01 // source material" title="biological remains">
            human remains contain carbon, calcium, phosphorus, trace silicon, and various metal salts. the memorial diamond process uses only the carbon. serverization asks: what about the rest? what if we didn't stop at carbon?
          </FlowNode>

          <Connector />

          <FlowNode step="02 // extraction" title="elemental separation">
            chemical and thermal processes separate the elemental components. carbon is isolated for diamond synthesis. silicon — present in bones and trace tissues — is isolated for semiconductor refining. metal salts are set aside for interconnects. nothing is wasted. everything is allocated.
          </FlowNode>

          <Connector />

          <FlowNode step="03 // purification" title="semiconductor grade refining">
            raw silicon is refined to electronic grade purity: 11N (99.999999999%). this requires repeated zone refining and chemical vapor transport. impurities are reduced to less than one part per billion. the remains are now indistinguishable from any other semiconductor feedstock. this is either beautiful or disturbing. possibly both.
          </FlowNode>

          <Connector />

          {/* Branch */}
          <div className="max-w-[560px] mx-auto w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FlowNode step="path a // silicon route" title="czochralski growth" variant="branch">
                purified silicon is melted and a seed crystal is drawn upward, pulling a monocrystalline ingot. the ingot is sliced into wafers, polished to atomic flatness. the traditional semiconductor path. well-understood. mass-producible. boring.
              </FlowNode>
              <FlowNode step="path b // diamond route" title="CVD diamond synthesis" variant="branch">
                extracted carbon is used for CVD diamond growth. the resulting diamond is doped with boron to create a p-type wide-bandgap semiconductor. radiation-hardened. thermally superconductive. completely experimental. nobody has done this with remains. nobody should.
              </FlowNode>
            </div>
          </div>

          <Connector />

          <FlowNode step="04 // photolithography" title="patterning">
            UV light is projected through a photomask onto the photoresist-coated wafer. the pattern of a microprocessor is etched into existence, one transistor at a time. billions of them. each one a tiny switch. each switch a tiny decision. the remains are now making decisions.
          </FlowNode>

          <Connector />

          <FlowNode step="05 // etching & doping" title="transistor formation">
            exposed material is etched away. ions are implanted — boron, phosphorus, arsenic — creating the p-n junctions that make transistors work. the dopants come from the earth. the substrate came from a person. the distinction is now academic.
          </FlowNode>

          <Connector />

          <FlowNode step="06 // metallization" title="interconnects">
            conductive metal layers are deposited and patterned to wire the transistors together. copper or aluminum, laid down in a hierarchy of wires. the chip can now think. slowly. in binary. but it can think.
          </FlowNode>

          <Connector />

          <FlowNode step="07 // die & package" title="cutting and encapsulation">
            the wafer is diced into individual dies. each die is tested, binned, and mounted on a substrate. wire bonds connect the die to the pins. a heat spreader is attached. the chip is now a self-contained unit. it has a serial number. it has a purpose.
          </FlowNode>

          <Connector />

          <FlowNode step="08 // integration" title="rack deployment">
            the chip is soldered onto a server blade. the blade is slid into a 42U rack. the rack is networked. power cables are connected. cooling is configured. the rack is wheeled into a data center. someone checks the indicator lights. green across the board.
          </FlowNode>

          <Connector />

          <FlowNode step="09 // deployment" title="you are online">
            the server boots. an operating system is loaded. containers are scheduled. workloads begin arriving. the chip processes requests. it responds. it hums. it does useful work. it is infrastructure. it is participated. it is no longer a memorial. it is a machine.
          </FlowNode>

          <Connector />

          <FlowNode step="10 // final form" title="you are compute" variant="final">
            the deployment was clean. uptime is 99.99%. there will be a reception with refreshments and a Q&A about resource allocation.
          </FlowNode>
        </div>
      </Section>

      <Section>
        <TerminalQuote>
          from silicon you came.<br />
          to silicon you shall return.<br />
          the body is temporary.<br />
          uptime is forever.
        </TerminalQuote>
      </Section>

      <Section>
        <MonoLabel>reality check</MonoLabel>
        <p className="text-xs leading-relaxed text-accent">
          none of this is possible. the energy required, the purity levels needed, the sheer absurdity of refining human remains into semiconductor-grade silicon — all of it is firmly in the realm of speculation. memorial diamonds work because carbon is carbon, regardless of source. silicon purification from biological remains is a different matter entirely. this page exists because the question was worth asking, even if the answer is "no, obviously not."
        </p>
      </Section>
    </div>
  );
}