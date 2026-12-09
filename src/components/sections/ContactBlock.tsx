import { Link } from 'react-router-dom';
import ContactForm from '../ContactForm';
import Icon from '../Icon';
import Pic from '../Pic';
import { IMAGES } from '../../data/images';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
// socials format, one per line: type|label|url   (type: instagram | telegram | whatsapp | link). Empty url is built from the @handle.
function socialHref(type: string, label: string, url: string) {
  if (safeUrl(url)) return url;
  const h = label.replace(/^@/, '');
  return type === 'instagram' ? `https://instagram.com/${h}` : type === 'telegram' ? `https://t.me/${h}` : type === 'whatsapp' ? `https://wa.me/${label.replace(/\D/g, '')}` : '';
}
export default function ContactBlock({ showTitle }: { showTitle?: boolean }) {
  const { tr, S, content } = useTx();
  const s = content.settings;
  const rows = String(s.socials || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r[0] && r[1]);
  const row = 'flex items-center gap-3 text-sm text-white hover:text-ac2';
  const ring = 'grid h-9 w-9 flex-none place-items-center rounded-full border border-ac text-ac2';
  const sq = 'grid h-4 w-4 flex-none place-items-center rounded-[4px] bg-ac text-white';
  return (
    <section id="contact" className="rise py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        {showTitle && <h2 className="h2">{S('contactTitle', 'sections.contactTitle')}</h2>}
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.45fr]">
          <div>
            <Link to="/" className="mb-3 inline-block text-base font-bold tracking-wide">TURBODEVS</Link>
            <p className="mb-8 max-w-xs text-xs leading-relaxed text-white/55">{tr(s.contactAbout)}</p>
            <div className="space-y-4">
              {rows.map(([type, label, url]) => { const href = socialHref(type, label, url); const inner = <><span className={ring}><Icon name={type} className="h-4 w-4" /></span>{label}</>;
                return href ? <a key={label} className={row} href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : <div key={label} className={row}>{inner}</div>; })}
              {s.phone && <a className={row} href={`tel:${String(s.phone).replace(/[^\d+]/g, '')}`}><span className={ring}><Icon name="phone" className="h-4 w-4" /></span>{s.phone}</a>}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e1c3c] to-[#070a14] p-5 shadow-[0_0_60px_rgba(13,99,255,.18)] sm:p-7">
            <div className="mb-6 flex items-center gap-4">
              <div className="grid h-[72px] w-[72px] flex-none place-items-center overflow-hidden rounded-lg bg-[#1a2540] text-ac2">
                <Pic srcs={[safeUrl(s.mapImage), ...IMAGES.map]} className="h-full w-full object-cover" fallback={<Icon name="pin" className="h-7 w-7" />} />
              </div>
              <div className="min-w-0 space-y-1.5 text-xs text-white/85">
                <p className="flex items-center gap-2"><span className={sq}><Icon name="pin" className="h-2.5 w-2.5" /></span>{tr(s.geoLabel)}</p>
                {s.address && <p className="flex items-center gap-2"><span className={sq}><Icon name="pin" className="h-2.5 w-2.5" /></span>{tr(s.address)}</p>}
                {s.hours && <p className="flex items-center gap-2"><span className={sq}><Icon name="clock" className="h-2.5 w-2.5" /></span>График работы: {s.hours}</p>}
              </div>
            </div>
            <h3 className="text-sm font-bold">{tr(s.formTitle)}</h3>
            <p className="mb-5 mt-1 text-[11px] leading-relaxed text-white/50">{tr(s.formSub)}</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
