import PageHero from '../components/PageHero';
import ContactBlock from '../components/sections/ContactBlock';
import Faq from '../components/sections/Faq';
import { useTx } from '../hooks/useTx';
export default function ContactsPage() { const { t } = useTx(); return <><PageHero title={t('nav.contacts')} sub={t('pages.contacts')} /><ContactBlock /><Faq /></>; }
