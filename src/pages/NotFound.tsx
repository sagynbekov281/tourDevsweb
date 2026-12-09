import { Link } from 'react-router-dom';
import { useTx } from '../hooks/useTx';
export default function NotFound() {
  const { t } = useTx();
  return <div className="px-5 py-32 text-center"><h1 className="text-6xl font-extrabold text-ac2">404</h1><p className="my-4 text-mut">{t('notFound')}</p><Link className="btn" to="/">{t('common.back')}</Link></div>;
}
