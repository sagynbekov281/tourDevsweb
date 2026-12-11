import { Section, Badge } from '../ui';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
export default function Reviews() {
  const { tr, S, content } = useTx();
  if (!content.review.length) return null;
  return (
    <Section id="reviews" title={S('reviewsTitle', 'sections.reviewsTitle')}>
      <div className="card-grid grid-auto">
        {content.review.map((r, i) => (
          <Reveal key={r.id} delay={i * 90} className="h-full">
            <figure className="card flex h-full flex-col">
              {r.placeholder && <Badge />}
              <span aria-hidden className="mb-2 select-none font-serif text-6xl leading-none text-ac/60">“</span>
              <blockquote className="flex-1 text-sm leading-relaxed text-white/75">{tr(r.text)}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                {safeUrl(r.photo) ? <img src={safeUrl(r.photo)} alt={tr(r.author)} loading="lazy" className="h-12 w-12 flex-none rounded-full object-cover" />
                  : <span aria-hidden className="grid h-12 w-12 flex-none place-items-center rounded-full bg-ac/20 text-ac2">{tr(r.author).slice(0, 1)}</span>}
                <span><b className="block text-sm">{tr(r.author)}</b><small className="text-white/50">{tr(r.role)}</small></span>
              </figcaption>
            </figure>
          </Reveal>))}
      </div>
    </Section>
  );
}
