import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import MonoLabel from '@/components/ui/MonoLabel';
import { ArrowUpRight } from 'lucide-react';

const disclosures = [
  { title: 'legal', body: 'this website does not constitute engineering advice. or biological advice. or funeral advice. or any advice whatsoever.' },
  { title: 'research', body: 'currently awaiting approximately fourteen scientific revolutions.' },
  { title: 'careers', body: 'we are not hiring. mostly because we do not exist.' },
  { title: 'press', body: '"this appears to be satire." correct.' },
];

const testimonials = [
  { quote: 'this raises several ethical questions.', author: 'an ethicist, correctly' },
  { quote: "this isn't how biology works.", author: 'a biologist, also correctly' },
  { quote: "why is there a section called 'rack compatibility'?", author: 'a journalist, forward thinking' },
];

export default function Contact() {
  return (
    <div>
      <PageHeader label="contact" title="contact" />

      <Section>
        <MonoLabel>contact</MonoLabel>
        <p className="text-sm lg:text-base leading-relaxed">
          please do not contact us asking whether we can actually convert your grandfather into kubernetes. we cannot. yet. we will update this section when the situation changes, which is to say, we do not expect to update this section.
        </p>
      </Section>

      <Section>
        <MonoLabel>disclosures</MonoLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {disclosures.map((item) => (
            <div
              key={item.title}
              className="group border border-border p-6 transition-colors hover:bg-muted/20 hover:border-foreground cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-mono text-xs tracking-wider text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-foreground/70">
                    {item.body}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-accent group-hover:text-foreground transition-colors flex-shrink-0 mt-0.5" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <MonoLabel>testimonials</MonoLabel>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="border-l-2 border-foreground pl-6 py-2">
              <p className="font-heading text-xl lg:text-2xl leading-snug text-foreground/90 mb-4">
                "{t.quote}"
              </p>
              <p className="font-mono text-xs text-accent">— {t.author}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}