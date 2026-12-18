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
  const badgeCls = 'flex w-fit max-w-full items-center gap-2 rounded-full border border-[#d6e2f3] bg-white/90 p-1.5 text-sm text-[#344156] shadow-[0_8px_24px_rgba(36,78,130,.10)] backdrop-blur sm:text-base';
  const badgeInner = <>
    <span className="rounded-full bg-gradient-to-b from-[#2d7bff] to-[#0b57e8] px-3 py-1 font-medium">{tag}</span>
    <span className="min-w-0 max-w-[125px] flex-1 truncate px-1 text-[#344156] sm:max-w-[205px]">{text}</span>
    <span className="grid h-7 w-12 flex-none place-items-center rounded-full bg-gradient-to-b from-[#2d7bff] to-[#0b57e8]"><Icon name="arrowRight" className="h-4 w-4" /></span></>;
  const playBtn = <><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-black"><svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg></span>{t('hero.presentation')}</>;
  return (
    <section className="hero-section relative -mt-[72px] flex min-h-[530px] items-center overflow-hidden px-5 pb-10 pt-[72px] sm:min-h-[700px] lg:min-h-[720px]">
      <div aria-hidden className="hero-backdrop pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_38%,rgba(75,143,255,.22),transparent_28%),linear-gradient(135deg,#f6f9fd_0%,#edf4fb_62%,#ddeaff_100%)]" />
      <Pic srcs={[...IMAGES.hero, safeUrl(s.heroImage)]} className="hero-art pointer-events-none absolute right-[-8%] top-1/2 h-[72%] w-[58%] -translate-y-[52%] object-contain sm:right-[-18%] sm:h-[60%] sm:w-[35%] lg:right-[-4%] lg:top-[52%] lg:h-[76%] lg:w-[42%]"
        fallback={<div aria-hidden className="pointer-events-none absolute right-[5%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full shadow-[0_0_120px_rgba(13,99,255,.20)] [background:radial-gradient(circle_at_50%_30%,#dceeff,#b9d5ff_54%,#edf4fb)]" />} />
      <div aria-hidden className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#eef4fb] to-transparent" />
      <div className="rise relative mx-auto flex w-full max-w-6xl items-center">
        <div className="relative z-10 w-full sm:w-[68%] lg:w-[54%]">
          {(tag || text) && <div className="mb-7 max-w-full">{isInternal(badgeLink) ? <Link to={badgeLink} className={`hero-announcement ${badgeCls}`}>{badgeInner}</Link> : <a href={badgeLink} target="_blank" rel="noopener noreferrer" className={`hero-announcement ${badgeCls}`}>{badgeInner}</a>}</div>}
          <h1 className="text-[2rem] font-extrabold leading-[1.08] text-[#111827] sm:text-[2.5rem] md:text-[3rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl whitespace-pre-line text-base text-[#5f6d82] md:text-xl">{sub}</p>
          <div className="mt-9 flex w-full max-w-md flex-col gap-3 sm:max-w-none md:flex-row">
            {pres ? <a className="btn-outline text-[17px] md:px-4 lg:min-w-[230px] lg:px-6" href={pres} target="_blank" rel="noopener noreferrer">{playBtn}</a> : <Link className="btn-outline text-[17px] md:px-4 lg:min-w-[230px] lg:px-6" to="/about">{playBtn}</Link>}
            <Link className="btn text-[17px] md:px-4 lg:min-w-[230px] lg:px-6" to="/contacts">{t('hero.contact')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
