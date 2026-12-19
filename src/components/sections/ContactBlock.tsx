import { Link } from 'react-router-dom';
import type { IconType } from 'react-icons';
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import ContactForm from '../ContactForm';
import Icon from '../Icon';
import Pic from '../Pic';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
import HomeLink from '../HomeLink';
// socials format, one per line: type|label|url   (type: instagram | telegram | whatsapp | link). Empty url is built from the @handle.
const INSTAGRAM_URL = 'https://www.instagram.com/omurbek_amanbaev.ai?gwpx=bDlma2xpMzE3anJr';
const DEFAULT_SOCIALS = `instagram|@omurbek_amanbaev.ai|${INSTAGRAM_URL}\ntelegram|@omurbek_amanbaev|https://t.me/omurbek_amanbaev`;
const SOCIAL_ICONS: Record<string, IconType> = {
  instagram: FaInstagram,
  telegram: FaTelegramPlane,
  whatsapp: FaWhatsapp
};
const SOCIAL_ICON_BACKGROUNDS: Record<string, string> = {
  instagram: 'bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]',
  telegram: 'bg-[#229ED9]',
  whatsapp: 'bg-[#25D366]'
};
const parse = (v: unknown) => String(v || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r[0] && r[1]);
const whatsappUrl = (value: string) => {
  const digits = value.replace(/\D/g, '');
  const number = digits.startsWith('996') ? digits : digits.startsWith('0') ? `996${digits.slice(1)}` : digits;
  return number ? `https://wa.me/${number}` : '';
};
function href(type: string, label: string, url: string) {
  if (safeUrl(url)) return url;
  const h = label.replace(/^@/, '');
  return type === 'instagram' ? `https://instagram.com/${h}` : type === 'telegram' ? `https://t.me/${h}` : type === 'whatsapp' ? whatsappUrl(label) : '';
}
// round icon: white ring + blue gradient disc, as in the design
function Ring({ name }: { name: string }) {
  const BrandIcon = SOCIAL_ICONS[name];
  const iconBackground = SOCIAL_ICON_BACKGROUNDS[name] || 'bg-gradient-to-b from-[#3b8bff] to-[#0b57e8]';
  return <span className="grid h-12 w-12 flex-none place-items-center rounded-full border-2 border-white/90"><span className={`grid h-9 w-9 place-items-center rounded-full text-white ${iconBackground}`}>{BrandIcon ? <BrandIcon aria-hidden="true" className="h-5 w-5" /> : <Icon name={name} className="h-[18px] w-[18px]" />}</span></span>;
}
export default function ContactBlock({ showTitle }: { showTitle?: boolean }) {
  const { t, tr, S, content } = useTx();
  const s = content.settings;
  const parsed = parse(s.socials), rows = parsed.length ? parsed : parse(DEFAULT_SOCIALS);   // icons always show, even if the saved settings are empty
  const phone = String(s.phone || '0706040305');
  const whatsapp = whatsappUrl(phone);
  const line = 'contact-link flex items-center gap-4 text-sm text-white hover:text-ac2';
  return (
    <section id="contact" className="rise py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {showTitle && <h2 className="h2">{S('contactTitle', 'sections.contactTitle')}</h2>}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-stretch">
          {/* left (slides in from the left): logo + text at the top, round social icons at the bottom */}
          <Reveal from="left" className="h-full">
            <div className="contact-intro flex h-full flex-col justify-between gap-10 pt-2">
              <div>
                <HomeLink className="contact-brand text-xl font-semibold">ИП Аманбаев</HomeLink>
                <p className="contact-description mt-4 max-w-[20rem] text-[13px] leading-snug text-white">{tr(s.contactAbout) || t('contact.aboutFallback')}</p>
              </div>
              <div className="contact-socials space-y-4">
                {rows.map(([type, label, url], index) => { const key = `${type}-${label}-${url}-${index}`; const h = href(type, label, url); const inner = <><Ring name={type} />{label}</>;
                  return h ? <a key={key} className={line} href={h} target="_blank" rel="noopener noreferrer">{inner}</a> : <div key={key} className={line}>{inner}</div>; })}
                <a className={line} href={whatsapp} target="_blank" rel="noopener noreferrer"><Ring name="whatsapp" />{phone}</a>
              </div>
            </div>
          </Reveal>
          {/* right (slides in from the right): card with map, address and the form */}
          <Reveal from="right" delay={120} className="h-full">
            <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-[#0c1c3f] via-[#07122a] to-[#04060b] p-5 shadow-[0_0_60px_rgba(13,99,255,.15)] sm:p-8">
              <div className="flex items-start gap-4">
                <div className="grid h-16 w-16 flex-none place-items-center overflow-hidden rounded-lg bg-[#1a2540] text-ac2">
                  <Pic srcs={[safeUrl(s.mapImage), '/map.png']} alt={t('contact.mapAlt')} className="h-full w-full object-cover" fallback={<Icon name="pin" className="h-7 w-7" />} />
                </div>
                <div className="min-w-0 space-y-2.5 text-[13px] text-white">
                  <p className="flex items-center gap-2 font-medium"><Icon name="pin" className="h-4 w-4 flex-none text-ac2" />{tr(s.geoLabel)}</p>
                  {s.address && <p className="flex items-center gap-2"><Icon name="building2" className="h-4 w-4 flex-none text-ac2" />{tr(s.address)}</p>}
                  {s.hours && <p className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 flex-none text-ac2" />{t('contact.hours')}: {tr(s.hours)}</p>}
                </div>
              </div>
              <h3 className="mt-10 text-sm font-bold text-white md:mt-14">{tr(s.formTitle)}</h3>
              <p className="mb-5 mt-1.5 max-w-sm text-[11px] leading-snug text-white/80">{tr(s.formSub)}</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}