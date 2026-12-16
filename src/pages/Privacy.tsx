import { PageHead, Section } from '../components/ui';
import { useTx } from '../hooks/useTx';
export default function Privacy() {
  const { t, tr, content } = useTx();
  const sections = tr(content.settings.privacyText).split(/\n\n+/).filter(Boolean);
  return <><PageHead title={t('privacy.title')} /><Section title={t('privacy.title')}>
    <article className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-mut sm:text-base">
      {sections.map((section, i) => {
        const [heading, ...body] = section.split('\n');
        return <section key={i}>
          {i === 0
            ? <p>{section}</p>
            : <><h2 className="mb-1 font-semibold text-white">{heading}</h2><p className="whitespace-pre-line">{body.join('\n')}</p></>}
        </section>;
      })}
    </article>
  </Section></>;
}
