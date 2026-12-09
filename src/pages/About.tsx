import { PageHead } from '../components/ui';
import About from '../components/sections/About';
import Partners from '../components/sections/Partners';
import Reviews from '../components/sections/Reviews';
import Cta from '../components/sections/Cta';
import { useTx } from '../hooks/useTx';
export default function AboutPage() { const { t } = useTx(); return <><PageHead title={t('nav.about')} /><About /><Partners /><Reviews /><Cta /></>; }
