import { PageHead } from '../components/ui';
import Services from '../components/sections/Services';
import Stages from '../components/sections/Stages';
import Tools from '../components/sections/Tools';
import Cta from '../components/sections/Cta';
import { useTx } from '../hooks/useTx';
export default function ServicesPage() { const { t } = useTx(); return <><PageHead title={t('nav.services')} /><Services /><Stages /><Tools /><Cta /></>; }
