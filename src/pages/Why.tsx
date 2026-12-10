import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Why from '../components/sections/Why';
import Stages from '../components/sections/Stages';
import Reviews from '../components/sections/Reviews';
import { useTx } from '../hooks/useTx';
export default function WhyPage() { const { t } = useTx(); return <><PageHero title={t('nav.why')} sub={t('pages.why')}><Link className="btn" to="/contacts">{t('hero.contact')}</Link></PageHero><Why detailed /><Stages /><Reviews /></>; }
