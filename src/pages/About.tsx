import PageHero from '../components/PageHero';
import About from '../components/sections/About';
import StatsStrip from '../components/sections/StatsStrip';
import Why from '../components/sections/Why';
import Partners from '../components/sections/Partners';
import Reviews from '../components/sections/Reviews';
import { useTx } from '../hooks/useTx';
export default function AboutPage() { const { t } = useTx(); return <><PageHero title={t('nav.about')} sub={t('pages.about')} /><StatsStrip /><About /><Why /><Partners /><Reviews /></>; }
