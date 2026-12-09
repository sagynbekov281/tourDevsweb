import { Section } from '../ui';
import { useTx } from '../../hooks/useTx';
export default function Stages() {
  const { tr, S, content } = useTx();
  if (!content.stage.length) return null;
  return (
    <Section id="stages" title={S('stagesTitle', 'sections.stagesTitle')} alt>
      <ol className="grid-auto">
        {content.stage.map((s, i) => (
          <li key={s.id} className="card">
            <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-ac font-bold">{i + 1}</span>
            <b className="block">{tr(s.title)}</b><p className="text-mut">{tr(s.text)}</p>
          </li>))}
      </ol>
    </Section>
  );
}
