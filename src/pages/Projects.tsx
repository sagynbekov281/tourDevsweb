import { PageHead } from '../components/ui';
import Projects from '../components/sections/Projects';
import Cta from '../components/sections/Cta';
import { useTx } from '../hooks/useTx';
export default function ProjectsPage() { const { t } = useTx(); return <><PageHead title={t('nav.projects')} /><Projects /><Cta /></>; }
