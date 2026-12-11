import { useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTx } from '../hooks/useTx';
import { sendLead } from '../lib/api';
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2));
export default function ContactForm() {
  const { t, S } = useTx();
  const [params] = useSearchParams();
  const plan = params.get('plan') || '';
  const key = useRef(uid());                    // idempotency key: repeated submits never create duplicates
  const [f, setF] = useState({ name: '', contact: '', website: '' });
  const [st, setSt] = useState<{ kind: '' | 'ok' | 'err' | 'busy'; msg: string }>({ kind: '', msg: '' });
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }));
  async function submit(e: FormEvent) {
    e.preventDefault();
    const okContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.contact) || /^\+?[\d\s()-]{7,20}$/.test(f.contact);
    if (f.name.trim().length < 2) return setSt({ kind: 'err', msg: t('form.errName') });
    if (!okContact) return setSt({ kind: 'err', msg: t('form.errContact') });
    setSt({ kind: 'busy', msg: t('form.sending') });
    try {
      await sendLead({ ...f, message: '', consent: true, plan, key: key.current });   // consent = the notice under the button
      setSt({ kind: 'ok', msg: t('form.ok') }); setF({ name: '', contact: '', website: '' }); key.current = uid();
    } catch (err) { setSt({ kind: 'err', msg: (err as Error).message === 'demo' ? t('form.demo') : t('form.errSend') }); }
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-3.5">
      {plan && <p className="text-xs text-white/60">{t('form.plan')}: <b className="text-white">{plan}</b></p>}
      <input aria-label={t('form.name')} placeholder={t('form.phName')} value={f.name} onChange={e => set('name', e.target.value)} autoComplete="name" required className="!min-h-[50px] !rounded-2xl !border-0 !bg-[#2a2d36] !px-6 !text-base sm:!text-xs" />
      <input aria-label={t('form.contact')} placeholder={t('form.phContact')} value={f.contact} onChange={e => set('contact', e.target.value)} autoComplete="tel" required className="!min-h-[50px] !rounded-2xl !border-0 !bg-[#2a2d36] !px-6 !text-base sm:!text-xs" />
      <input className="!absolute !-left-[9999px] !h-px !w-px !min-h-0 opacity-0" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={e => set('website', e.target.value)} name="website" />
      <button className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0a6cff] via-[#0a58db] to-[#082f73] text-base text-white transition hover:brightness-110 disabled:opacity-60" disabled={st.kind === 'busy'}>{t('form.send')}</button>
      <p className="text-center text-[10px] text-white/30">{S('consentText', 'form.consent')} <Link to="/privacy" target="_blank" className="underline">{t('form.privacy')}</Link></p>
      <p role="status" className={`min-h-5 text-center text-sm ${st.kind === 'ok' ? 'text-emerald-400' : st.kind === 'err' ? 'text-red-400' : 'text-mut'}`}>{st.msg}</p>
    </form>
  );
}
