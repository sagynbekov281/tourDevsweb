import { Link } from 'react-router-dom';
import Icon from '../Icon';
import Pic from '../Pic';
import { isInternal } from '../ui';
import { IMAGES } from '../../data/images';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
export default function Hero() {
  const { t, tr, S, content } = useTx();
  const s = content.settings;
  const title = S('heroTitle', 'hero.title'), sub = S('heroSub', 'hero.sub'), pres = safeUrl(s.presentationUrl);
  const badgeLink = String(s.heroBadgeLink || '/contacts'), tag = tr(s.heroBadgeTag), text = tr(s.heroBadgeText);
  const badgeCls = 'flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#1b1e27]/80 p-1.5 text-xs backdrop-blur sm:text-sm';
  const badgeInner = <>
    <span className="rounded-full bg-gradient-to-b from-[#2d7bff] to-[#0b57e8] px-3 py-1 font-medium">{tag}</span>
    <span className="truncate px-1 text-white/90">{text}</span>
    <span className="grid h-7 w-12 flex-none place-items-center rounded-full bg-gradient-to-b from-[#2d7bff] to-[#0b57e8]"><Icon name="arrowRight" className="h-4 w-4" /></span></>;
  const playBtn = <><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-black"><svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg></span>{t('hero.presentation')}</>;
  const parts = title.split(/(TURBO DEVS)/i);
  return (
    <section className="relative -mt-[72px] flex min-h-[640px] items-center justify-center overflow-hidden px-5 pb-16 pt-[72px] md:min-h-[780px] lg:min-h-[860px]">
      {/* ball photo from /public (or admin) behind the title; CSS ball if the file is missing */}
      <Pic srcs={[safeUrl(s.heroImage), ...IMAGES.hero]} className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        fallback={<div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_180px_rgba(13,99,255,.35)] md:h-[780px] md:w-[780px] [background:radial-gradient(circle_at_50%_30%,#0d2352,#050b1c_62%,#020409)]" />} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
      <div className="rise relative mx-auto flex max-w-4xl flex-col items-center text-center">
        {(tag || text) && <div className="mb-8">{isInternal(badgeLink) ? <Link to={badgeLink} className={badgeCls}>{badgeInner}</Link> : <a href={badgeLink} target="_blank" rel="noopener noreferrer" className={badgeCls}>{badgeInner}</a>}</div>}
        <h1 className="text-[2rem] min-[400px]:text-4xl font-extrabold uppercase leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.5rem]">
          {parts.map((p, i) => /^turbo devs$/i.test(p)
            ? <span key={i} className="block bg-gradient-to-b from-[#c4dbff] to-[#4d93ff] bg-clip-text text-transparent">{p}</span>
            : <span key={i}>{p.trim()}</span>)}
        </h1>
        <p className="mt-5 max-w-2xl whitespace-pre-line text-sm text-white/85 md:text-lg">{sub}</p>
        <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          {pres ? <a className="btn-outline sm:min-w-[270px]" href={pres} target="_blank" rel="noopener noreferrer">{playBtn}</a> : <Link className="btn-outline sm:min-w-[270px]" to="/about">{playBtn}</Link>}
          <Link className="btn sm:min-w-[270px]" to="/contacts">{t('hero.contact')}</Link>
        </div>
      </div>
    </section>
  );
}
