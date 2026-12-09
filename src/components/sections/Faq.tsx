import { useState } from 'react';
import { Section } from '../ui';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
export default function Faq() {
  const { tr, S, content } = useTx();
  const [open, setOpen] = useState<string | null>(null);   // one answer open at a time; click again to close
  if (!content.faq.length) return null;
  return (
    <Section id="faq" title={S('faqTitle', 'sections.faqTitle')}>
      <div className="mx-auto max-w-3xl space-y-3">
        {content.faq.map((f, i) => {
          const on = open === f.id;
          return (
            <Reveal key={f.id} delay={i * 50}>
              <div className={`rounded-xl border transition-colors ${on ? 'border-ac/60 bg-card2/60' : 'border-white/10 bg-card hover:border-ac/40'}`}>
                <button className="flex min-h-[56px] w-full items-center justify-between gap-4 rounded-xl px-5 py-3 text-left font-medium" aria-expanded={on} aria-controls={`a-${f.id}`} onClick={() => setOpen(on ? null : f.id)}>
                  {tr(f.q)}<span aria-hidden className={`text-xl text-ac2 transition-transform duration-300 ${on ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div id={`a-${f.id}`} role="region" className={`grid transition-all duration-300 ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="overflow-hidden whitespace-pre-line px-5 text-sm text-white/60"><span className="block pb-4">{tr(f.a)}</span></p>
                </div>
              </div>
            </Reveal>);
        })}
      </div>
    </Section>
  );
}
