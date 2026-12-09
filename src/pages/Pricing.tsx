import { PageHead } from '../components/ui';
import Plans from '../components/sections/Plans';
import Tools from '../components/sections/Tools';
import Faq from '../components/sections/Faq';
import Cta from '../components/sections/Cta';
import { useTx } from '../hooks/useTx';
export default function PricingPage() { const { t } = useTx(); return <><PageHead title={t('nav.pricing')} /><Plans /><Tools /><Faq /><Cta /></>; }
