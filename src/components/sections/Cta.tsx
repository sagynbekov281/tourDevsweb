import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
export default function Cta() {
  const { S } = useTx();
  return (
    <section className="px-5 py-12 md:py-16">
      <Reveal className="mx-auto max-w-4xl">
        <div className="glow-pulse rounded-3xl border border-ac/40 bg-gradient-to-br from-[#10204a] to-[#070a14] p-8 text-center md:p-12">
          <h2 className="mb-6 text-2xl font-extrabold uppercase italic md:text-4xl">{S('ctaTitle', 'sections.ctaTitle')}</h2>
          <Link className="btn px-10" to="/contacts">{S('ctaButton', 'sections.ctaButton')}</Link>
        </div>
      </Reveal>
    </section>
  );
}
