import { FaArrowRight, FaChartLine, FaGear, FaGlobe } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import { Section } from '../ui';
import { useTx } from '../../hooks/useTx';

const SOLUTIONS = [
  { icon: FaGlobe, title: 'solutions.leads.title', problem: 'solutions.leads.problem', answer: 'solutions.leads.answer' },
  { icon: FaChartLine, title: 'solutions.sales.title', problem: 'solutions.sales.problem', answer: 'solutions.sales.answer' },
  { icon: FaGear, title: 'solutions.infrastructure.title', problem: 'solutions.infrastructure.problem', answer: 'solutions.infrastructure.answer' }
];

export default function Solutions() {
  const { t } = useTx();
  return (
    <Section id="solutions" title={t('sections.solutionsTitle')}>
      <p className="solutions-intro">{t('sections.solutionsIntro')}</p>
      <div className="grid gap-4 md:grid-cols-3">
        {SOLUTIONS.map(({ icon: Glyph, title, problem, answer }, i) => (
          <Reveal key={title} delay={i * 90} className="h-full">
            <article className="solution-card h-full">
              <span className="solution-icon"><Glyph aria-hidden="true" /></span>
              <span className="solution-label">{t('solutions.problemLabel')}</span>
              <h3>{t(title)}</h3>
              <p>{t(problem)}</p>
              <span className="solution-divider" />
              <span className="solution-label solution-label-answer">{t('solutions.answerLabel')}</span>
              <p>{t(answer)}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-7 text-center">
        <Link className="btn" to="/contacts">{t('solutions.cta')} <FaArrowRight aria-hidden="true" /></Link>
      </div>
    </Section>
  );
}
