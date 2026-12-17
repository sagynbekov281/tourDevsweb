import { Link } from 'react-router-dom';
import { Section, Empty, lines } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
export default function Plans({ limit }: { limit?: number } = {}) {
  const { t, tr, S, content } = useTx();
  const plans = limit === undefined ? content.plan : content.plan.slice(0, limit);
  const hasMore = limit !== undefined && content.plan.length > limit;
  return (
    <Section id="plans" title={S('plansTitle', 'sections.plansTitle')} sub={tr(content.settings.plansSub)}>
      <div className="card-grid mx-auto grid max-w-5xl gap-4 md:grid-cols-[1fr_1.08fr_1fr] md:items-center">
        {plans.length ? plans.map((p, i) => {
          const feat = !!p.featured;
          return (
            <Reveal key={p.id} delay={i * 120}>
              <div className={`flex flex-col rounded-3xl border transition-all duration-300 hover:[translate:0_-8px] ${feat
                ? 'glow-pulse min-h-[380px] border-ac2/30 bg-gradient-to-b from-[#0d1c46] via-[#0a1840] to-[#0a2a78] p-4 sm:p-5 md:min-h-[420px] md:px-6 md:py-7 hover:shadow-[0_20px_60px_rgba(13,99,255,.45)]'
                : 'min-h-[360px] border-white/5 bg-gradient-to-b from-[#1f2026] to-[#0e0f12] p-4 md:px-6 md:py-6 hover:border-ac2/50 hover:shadow-[0_20px_60px_rgba(13,99,255,.25)]'}`}>
                <b className="text-center text-sm font-medium" style={{ color: tr(p.accent) || '#4d93ff' }}>{tr(p.name)}</b>
                <div className={`mt-4 text-center font-extrabold uppercase text-white ${feat ? 'text-2xl' : 'text-xl'}`}>{tr(p.price)}</div>
                <Link to={`/contacts?plan=${encodeURIComponent(tr(p.name))}`}
                  className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl text-sm text-white transition hover:brightness-125 ${feat ? 'bg-gradient-to-b from-[#2d7bff] to-[#0b57e8] shadow-glow' : 'bg-[#2c2e35]'}`}>{t('common.contactBtn')}</Link>
                <ul className={`mt-7 ${feat ? 'space-y-4 text-sm' : 'space-y-3.5 text-[13px]'}`}>
                  {lines(tr(p.features)).map((f, k) => (
                    <li key={k} className="flex items-start gap-3 text-white"><span className="mt-px grid h-5 w-5 flex-none place-items-center rounded-full bg-[#1f6bff]"><Icon name="check" className="h-3 w-3" /></span><span className="leading-snug">{f}</span></li>))}
                </ul>
              </div>
            </Reveal>);
        }) : <Empty />}
      </div>
      {hasMore && <div className="mt-8 text-center"><Link className="btn-ghost" to="/pricing">{t('common.allPlans')}</Link></div>}
    </Section>
  );
}
