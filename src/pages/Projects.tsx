import PageHero from '../components/PageHero';
import Projects from '../components/sections/Projects';
import Partners from '../components/sections/Partners';
import Reviews from '../components/sections/Reviews';
import { useTx } from '../hooks/useTx';
export default function ProjectsPage() { const { t } = useTx(); return <><PageHero title={t('nav.projects')} sub={t('pages.projects')} /><Projects filterable /><Partners /><Reviews /></>; }
