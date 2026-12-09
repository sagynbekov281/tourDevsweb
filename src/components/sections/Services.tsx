import { Section, Empty } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
export default function Services() {
  const { tr, S, content } = useTx();
  return (
    <Section id="services" title={S('servicesTitle', 'sections.servicesTitle')}>
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.service.length ? content.service.map((s, i) => {
          const blue = i % 2 === 0;
          return (
            <Reveal key={s.id} delay={i * 90} className="lg:[&:nth-child(3n+2)]:-translate-y-6">
            <div className={`group h-full transition-all duration-300 hover:[translate:0_-6px] ${blue ? 'card-blue hover:shadow-[0_18px_50px_rgba(13,99,255,.55)]' : 'card-dark hover:border-ac/60 hover:shadow-[0_18px_50px_rgba(13,99,255,.25)]'}`}>
              <div className="flex items-start justify-between gap-3">
                <b className="text-[15px] font-semibold leading-snug">{tr(s.title)}</b>
                <span className={`grid h-9 w-9 flex-none place-items-center rounded-lg transition duration-300 group-hover:rotate-12 group-hover:scale-110 ${blue ? 'bg-black' : 'bg-ac'} text-white`}><Icon name={s.icon} className="h-4 w-4" /></span>
              </div>
              <p className="mt-10 text-xs leading-relaxed text-white/75">{tr(s.text)}</p>
            </div>
            </Reveal>);
        }) : <Empty />}
      </div>
    </Section>
  );
}
