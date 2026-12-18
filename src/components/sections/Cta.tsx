import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
export default function Cta() {
  const { S } = useTx();
  return (
    <section className="px-5 py-10 md:py-14">
      <Reveal className="mx-auto max-w-[1180px]">
        <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#176be9,#092d80)] px-7 py-9 text-left shadow-[0_24px_60px_rgba(23,107,233,.22)] md:flex md:items-center md:justify-between md:px-12 md:py-11">
          <div aria-hidden className="absolute -right-10 -top-24 h-64 w-64 rotate-12 rounded-[50px] border-[28px] border-white/10" />
          <h2 className="relative max-w-2xl text-2xl font-extrabold leading-tight text-white md:text-4xl">{S('ctaTitle', 'sections.ctaTitle')}</h2>
          <Link className="relative mt-6 inline-flex min-h-[52px] items-center justify-center rounded-xl bg-white px-8 font-semibold text-[#1458c5] transition hover:-translate-y-0.5 md:mt-0" to="/contacts">{S('ctaButton', 'sections.ctaButton')}</Link>
        </div>
      </Reveal>
    </section>
  );
}
