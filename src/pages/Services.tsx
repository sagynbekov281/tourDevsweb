import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Services from '../components/sections/Services';
import Stages from '../components/sections/Stages';
import Tools from '../components/sections/Tools';
import { useTx } from '../hooks/useTx';
export default function ServicesPage() {
  const { t } = useTx();
  return <><PageHero title={t('nav.services')} sub={t('pages.services')}><Link className="btn" to="/contacts">{t('hero.contact')}</Link><Link className="btn-ghost" to="/pricing">{t('nav.pricing')}</Link></PageHero><Services detailed /><Stages /><Tools /></>;
}
