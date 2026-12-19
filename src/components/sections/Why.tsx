import { Section, Empty } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import Pic from '../Pic';
import { IMAGES } from '../../data/images';
import { useTx } from '../../hooks/useTx';
// SVG flower used only if the /public/ejic.* picture is missing
function Flower() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-[0_0_40px_rgba(31,107,255,.6)]" aria-hidden>
      <defs><radialGradient id="pg" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#a9ccff" /><stop offset=".45" stopColor="#2f7bff" /><stop offset="1" stopColor="#0a2a8c" /></radialGradient></defs>
      {Array.from({ length: 12 }).map((_, i) => { const a = (i * 30 * Math.PI) / 180; return <circle key={i} cx={100 + 56 * Math.cos(a)} cy={100 + 56 * Math.sin(a)} r="27" fill="url(#pg)" />; })}
      <circle cx="100" cy="100" r="58" fill="url(#pg)" /><circle cx="100" cy="100" r="22" fill="#061a5c" opacity=".55" />
    </svg>
  );
}
export default function Why({ detailed }: { detailed?: boolean }) {
  const { tr, S, content } = useTx();
  const pos = ['sm:left-[6%] sm:top-[2%]', 'sm:right-0 sm:top-[38%]', 'sm:bottom-[2%] sm:left-[30%]'];
  if (detailed) return (
    <Section id="why" title={undefined}>
      <div className="card-grid grid gap-5 md:grid-cols-2">
        {content.why.map((w, i) => (
          <Reveal key={w.id} delay={i * 80} className="h-full">
            <div className="card why-detail-card group flex h-full items-start gap-4 !p-4 sm:gap-5 sm:!p-7">
              <span className="why-detail-icon grid h-12 w-12 flex-none place-items-center rounded-2xl bg-ac/15 text-ac2 transition group-hover:bg-ac group-hover:text-white sm:h-14 sm:w-14"><Icon name={w.icon || 'check'} className="h-6 w-6 sm:h-7 sm:w-7" /></span>
              <div><span className="why-detail-index text-xs font-bold">0{i + 1}</span><b className="block text-lg italic sm:text-xl">{tr(w.title)}</b><p className="mt-1 text-sm text-white/65">{tr(w.text)}</p></div>
            </div>
          </Reveal>))}
      </div>
      <div className="card-grid mt-5 grid gap-5 md:grid-cols-3">
        {content.callout.map((c, i) => (
          <Reveal key={c.id} delay={i * 100} className="h-full">
            <div className="why-callout h-full rounded-2xl border border-ac/30 bg-gradient-to-br from-[#0f2a66] to-[#070a14] p-5 sm:p-6"><b className="text-lg">{tr(c.title)}</b><p className="mt-2 text-sm text-white/70">{tr(c.text)}</p></div>
          </Reveal>))}
      </div>
    </Section>
  );
  return (
    <Section id="why" title={S('whyTitle', 'sections.whyTitle')} left>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        {/* rows slide in from the left one after another */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {content.why.length ? content.why.map((w, i) => (
            <Reveal key={w.id} from="left" delay={i * 90}>
              <div className="group flex items-center gap-4 py-5">
                <span className="grid h-6 w-6 flex-none place-items-center text-ac2"><Icon name={w.icon || 'check'} className="h-5 w-5" /></span>
                <div className="flex-1"><b className="block text-[15px] font-semibold italic">{tr(w.title)}</b><span className="text-xs italic text-white/55">{tr(w.text)}</span></div>
                <Icon name="arrow" className="h-5 w-5 flex-none text-white/50 transition group-hover:text-ac2" />
              </div>
            </Reveal>)) : <Empty />}
        </div>
        {/* flower + floating cards slide in from the right */}
        <Reveal from="right">
          <div className="relative mx-auto w-full max-w-lg sm:aspect-square">
            <div className="sway relative mx-auto aspect-square w-3/4 sm:absolute sm:inset-[14%] sm:w-auto">
              <Pic srcs={IMAGES.flower} className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_60px_rgba(31,107,255,.55)]" fallback={<Flower />} />
            </div>
            <div className="mt-4 grid gap-3 sm:mt-0 sm:block">
              {content.callout.map((c, i) => (
                <div key={c.id} style={{ animationDelay: `${i * 1.3}s` }} className={`floaty rounded-xl border border-white/5 bg-[#14161b]/90 p-3 backdrop-blur sm:absolute sm:w-[44%] ${pos[i % 3]}`}>
                  <b className="block text-sm font-medium">{tr(c.title)}</b><span className="text-[11px] leading-snug text-white/55">{tr(c.text)}</span>
                </div>))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}