import { PageHead, Section } from '../components/ui';
import { useTx } from '../hooks/useTx';
export default function Privacy() {
  const { t, tr, content } = useTx();
  return <><PageHead title={t('privacy.title')} /><Section title={t('privacy.title')}><p className="mx-auto max-w-3xl whitespace-pre-line text-mut">{tr(content.settings.privacyText)}</p></Section></>;
}
