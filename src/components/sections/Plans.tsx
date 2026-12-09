import { Link } from 'react-router-dom';
import { Section, Empty, lines } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
export default function Plans() {
  const { t, tr, S, content } = useTx();
  return (
    <Section id="plans" title={S('plansTitle', 'sections.plansTitle')} sub={tr(content.settings.plansSub)}>
      <div className="mx-auto grid max-w-5xl items-center gap-5 md:grid-cols-3">
        {content.plan.length ? content.plan.map((p, i) => {
          const feat = !!p.featured;
          return (
            <Reveal key={p.id} delay={i * 120} className="h-full">
            <div className={`flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:[translate:0_-8px] hover:border-ac2/70 hover:shadow-[0_20px_60px_rgba(13,99,255,.4)] ${feat ? 'glow-pulse' : ''} ${feat ? 'border-ac2/40 bg-gradient-to-b from-[#0d1530] via-[#0a1a4a] to-[#0b50e0]/70 py-8 shadow-glowlg md:py-12' : 'border-white/5 bg-gradient-to-b from-[#1a1d25] to-[#0a0c11]'}`}>
              <b className="text-center text-sm" style={{ color: tr(p.accent) || '#4d93ff' }}>{tr(p.name)}</b>
              <div className="mb-5 mt-3 text-center text-xl font-extrabold">{tr(p.price)}</div>
              <Link className={`${feat ? 'btn' : 'btn-ghost'} mb-6 w-full`} to={`/contacts?plan=${encodeURIComponent(tr(p.name))}`}>{t('common.contactBtn')}</Link>
              <ul className="space-y-3">
                {lines(tr(p.features)).map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-white/90"><span className="mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full bg-ac"><Icon name="check" className="h-2.5 w-2.5" /></span>{f}</li>))}
              </ul>
            </div>
            </Reveal>);
        }) : <Empty />}
      </div>
    </Section>
  );
}
