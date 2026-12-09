import { Section, Empty } from '../ui';
import Icon from '../Icon';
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
export default function Why() {
  const { tr, S, content } = useTx();
  const pos = ['sm:left-[6%] sm:top-[2%]', 'sm:right-0 sm:top-[38%]', 'sm:bottom-[2%] sm:left-[30%]'];
  return (
    <Section id="why" title={S('whyTitle', 'sections.whyTitle')} left>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="divide-y divide-white/10 border-y border-white/10">
          {content.why.length ? content.why.map(w => (
            <div key={w.id} className="group flex items-center gap-4 py-5">
              <span className="grid h-6 w-6 flex-none place-items-center text-ac2"><Icon name={w.icon || 'check'} className="h-5 w-5" /></span>
              <div className="flex-1"><b className="block text-[15px] font-semibold italic">{tr(w.title)}</b><span className="text-xs italic text-white/55">{tr(w.text)}</span></div>
              <Icon name="arrow" className="h-5 w-5 flex-none text-white/50 transition group-hover:text-ac2" />
            </div>)) : <Empty />}
        </div>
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
      </div>
    </Section>
  );
}
