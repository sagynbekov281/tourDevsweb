import { useTranslation } from 'react-i18next';
import { useContent } from '../context/ContentContext';
import { translateContentText } from '../locales/content';
// CMS values are a string or { ru, ky, en }; pick the current language, fall back to Russian
export const pick = (v: any, lang: string): string => (typeof v === 'string' ? v : v?.[lang] || v?.ru || '');
export function useTx() {
  const { t, i18n } = useTranslation();
  const { content, loading } = useContent();
  const lang = (i18n.resolvedLanguage || 'ru').slice(0, 2);
  const tr = (v: any) => translateContentText(pick(v, lang), lang);
  // editable text from admin, falling back to the built-in translation
  const S = (key: string, fallback: string) => tr(content.settings[key]) || t(fallback);
  return { t, lang, tr, S, content, loading };
}
