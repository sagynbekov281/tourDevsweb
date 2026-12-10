import PageHero from '../components/PageHero';
import Plans from '../components/sections/Plans';
import Faq from '../components/sections/Faq';
import Reviews from '../components/sections/Reviews';
import { useTx } from '../hooks/useTx';
export default function PricingPage() { const { t } = useTx(); return <><PageHero title={t('nav.pricing')} sub={t('pages.pricing')} /><Plans /><Faq /><Reviews /></>; }
