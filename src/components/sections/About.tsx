import { Link } from 'react-router-dom';
import { Section, Hl } from '../ui';
import Pic from '../Pic';
import { IMAGES } from '../../data/images';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
export default function About() {
  const { t, tr, S, content } = useTx();
  const s = content.settings;
  const paras = [s.aboutP1, s.aboutP2, s.aboutP3];
  return (
    <Section id="about" title={S('aboutTitle', 'sections.aboutTitle')}>
      <p className="mx-auto -mt-6 mb-12 max-w-md text-center text-sm text-white/85 md:text-base"><Hl text={tr(s.aboutLead)} /></p>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,330px)_1fr]">
        <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-ac/30 bg-card shadow-[0_0_40px_rgba(13,99,255,.18)]">
          <Pic srcs={[safeUrl(s.aboutImage), ...IMAGES.about]} alt="TURBO DEVS" className="absolute inset-0 h-full w-full object-cover"
            fallback={<div className="absolute inset-0 bg-gradient-to-br from-[#10204a] to-[#05070d]" />} />
          <div className="absolute inset-x-0 bottom-0 flex bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
            <Link to="/contacts" className="inline-flex min-h-[40px] items-center rounded-xl border border-ac bg-black/60 px-6 text-sm hover:bg-ac/20">{t('common.contactBtn')}</Link>
          </div>
        </div>
        <div className="flex flex-col">
          {content.stat.map((st, i) => (
            <div key={st.id} className="grid items-center gap-4 border-b border-white/10 py-5 first:pt-2 sm:grid-cols-[1fr_1fr]">
              <div className="flex items-center gap-4">
                <span className="grid h-12 min-w-12 flex-none place-items-center rounded-full border border-ac bg-black px-2 text-base font-semibold">{tr(st.value)}</span>
                <span className="text-sm text-white">{tr(st.label)}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-white/45">{tr(paras[i])}</p>
            </div>))}
          <div className="mt-auto grid items-end gap-5 pt-6 sm:grid-cols-[1fr_1fr]">
            <p className="text-[11px] leading-relaxed text-white/45">{tr(s.aboutBottom)}</p>
            {tr(s.aboutCardValue) && <div className="flex min-h-[150px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#2f7bff] to-[#0a3fb8] p-5 shadow-glow"><b className="text-3xl font-bold">{tr(s.aboutCardValue)}</b><span className="text-[11px] text-white/85">{tr(s.aboutCardText)}</span></div>}
          </div>
        </div>
      </div>
    </Section>
  );
}
