import { PageHead } from '../components/ui';
import Why from '../components/sections/Why';
import Stages from '../components/sections/Stages';
import Cta from '../components/sections/Cta';
import { useTx } from '../hooks/useTx';
export default function WhyPage() { const { t } = useTx(); return <><PageHead title={t('nav.why')} /><Why /><Stages /><Cta /></>; }
