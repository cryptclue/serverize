import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';

const faqs = [
  { q: 'am i immortal?', a: 'no. you are extremely well organized.' },
  { q: 'will i still be me?', a: 'philosophically? please consult philosophers. thermally? hopefully below 80c.' },
  { q: 'what operating system is recommended?', a: 'we encourage healthy family debate.' },
  { q: 'can i dual boot?', a: 'if you planned for it.' },
  { q: 'can my descendants game on me?', a: 'technically. whether they should is an ethical discussion.' },
  { q: 'what happens during maintenance?', a: 'please refrain from saying "grandpa is rebooting." even if accurate.' },
  { q: 'what if i become obsolete?', a: 'welcome to technology.' },
  { q: 'can i be virtualized?', a: "you've only just become hardware. please enjoy the experience first." },
  { q: 'can i become cloud infrastructure?', a: 'the phrase "return to the cloud" has tested surprisingly well in internal discussions.' },
  { q: 'can i become a nas?', a: 'yes. family photos deserve to stay in the family.' },
  { q: 'what if my family prefers traditional burial?', a: 'they are free to continue under the legacy deployment model.' },
  { q: 'is this real?', a: 'no.' },
  { q: 'are you proposing consciousness upload?', a: 'absolutely not. this has nothing to do with consciousness. this is about aesthetics.' },
  { q: 'would i still be me?', a: 'no. you would be approximately 0.0000000000% person. 99.9999999999% joke.' },
  { q: 'why?', a: 'have you seen servers.' },
  { q: 'why not become a tree?', a: 'trees are wonderful. however. tree cannot host minecraft.' },
  { q: 'why not become a diamond?', a: 'diamond cannot expose an api.' },
  { q: 'why not become a coral reef?', a: 'coral reef cannot run linux.' },
  { q: 'why not taxidermy?', a: 'taxidermy has, frankly, terrible airflow.' },
  { q: 'where would the server live?', a: 'ideally somewhere with redundant power.' },
  { q: 'what operating system?', a: "dealer's choice. arguments about distributions will continue after death." },
];

export default function Faq() {
  const [openItems, setOpenItems] = useState(new Set());

  const toggle = (i) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div>
      <PageHeader label="faq" title="frequently asked questions" />

      <Section>
        <div className="divide-y divide-border">
          {faqs.map((faq, i) => (
            <div key={i} className="py-4">
              <button
                onClick={() => toggle(i)}
                className="flex items-start justify-between w-full text-left gap-4"
              >
                <span className="flex gap-4 items-start">
                  <span className="font-mono text-xs text-accent mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-sm text-foreground">
                    {faq.q}
                  </span>
                </span>
                <span className="font-mono text-sm text-accent shrink-0 mt-0.5">
                  {openItems.has(i) ? '-' : '+'}
                </span>
              </button>
              {openItems.has(i) && (
                <div className="mt-3 ml-8 text-sm leading-relaxed text-foreground/70">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}