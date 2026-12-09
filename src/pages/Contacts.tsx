import { PageHead } from '../components/ui';
import ContactBlock from '../components/sections/ContactBlock';
import { useTx } from '../hooks/useTx';
export default function ContactsPage() { const { t } = useTx(); return <><PageHead title={t('nav.contacts')} /><ContactBlock showTitle /></>; }
