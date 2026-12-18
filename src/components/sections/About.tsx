import { Link } from 'react-router-dom';
import { Section, Hl } from '../ui';
import Pic from '../Pic';
import Reveal from '../Reveal';
import CountUp from '../CountUp';
import { IMAGES } from '../../data/images';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
export default function About() {
  const { t, tr, S, content } = useTx();
  const s = content.settings;
  const paras = [s.aboutP1, s.aboutP2, s.aboutP3];
  return (
    <Section id="about" title={S('aboutTitle', 'sections.aboutTitle')}>
      <p className="mx-auto -mt-6 mb-12 max-w-md text-center text-sm text-white md:text-base"><Hl text={tr(s.aboutLead)} /></p>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,300px)_1fr]">
        {/* photo: /public/ofice.(jpg|png|webp) — slides in from the left */}
        <Reveal from="left" className="h-full">
          <div className="relative h-full min-h-[360px] overflow-hidden rounded-3xl bg-card lg:min-h-[420px]">
            <Pic srcs={['/ofice.png', safeUrl(s.aboutImage), ...IMAGES.about]} alt="ИП Аманбаев" className="absolute inset-0 h-full w-full object-cover"
              fallback={<div className="absolute inset-0 bg-gradient-to-br from-[#10204a] to-[#05070d]" />} />
            <div className="absolute inset-x-0 bottom-0 flex bg-gradient-to-t from-black/50 to-transparent p-4 pt-16">
              <Link to="/contacts" className="about-contact-link inline-flex min-h-[40px] items-center rounded-xl border border-ac bg-black/60 px-7 text-sm text-white hover:bg-ac/20">{t('common.contactBtn')}</Link>
            </div>
          </div>
        </Reveal>
        <div className="flex h-full flex-col">
          {content.stat.map((st, i) => (
            <Reveal key={st.id} from="right" delay={i * 130}>
              <div className="grid items-center gap-4 border-b border-white/10 py-7 first:pt-2 sm:grid-cols-2">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-full border border-ac bg-black text-sm font-semibold"><CountUp value={tr(st.value)} /></span>
                  <span className="text-sm text-white">{tr(st.label)}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-white/45">{tr(paras[i])}</p>
              </div>
            </Reveal>))}
          <div className="mt-auto flex flex-col-reverse items-stretch gap-5 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <Reveal from="left" delay={content.stat.length * 130}>
              <p className="max-w-[11rem] text-xs leading-relaxed text-white/45">{tr(s.aboutBottom)}</p>
            </Reveal>
            {tr(s.aboutCardValue) && <Reveal from="up" delay={content.stat.length * 130 + 100} className="w-full sm:w-[180px]">
              <div className="floaty glow-pulse flex min-h-[150px] w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#2f80ff] to-[#0a2d73] p-5">
                <b className="text-3xl font-bold italic"><CountUp value={tr(s.aboutCardValue)} /></b>
                <span className="text-[11px] leading-snug text-white">{tr(s.aboutCardText)}</span>
              </div>
            </Reveal>}
          </div>
        </div>
      </div>
    </Section>
  );
}