"use client";
import Link from 'next/link';
import { useLang } from '@/components/LanguageProvider';

export default function Nav() {
  const { t, lang, setLang } = useLang();
  return (
    <div className="container flex items-center justify-between py-4">
      <Link href="/" className="text-2xl font-bold tracking-wider">ET-AGRO</Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/detect" className="hover:underline">{t('nav_detect')}</Link>
        <Link href="/soil" className="hover:underline">{t('nav_soil')}</Link>
        <Link href="/weather" className="hover:underline">{t('nav_weather')}</Link>
        <Link href="/market" className="hover:underline">{t('nav_market')}</Link>
        <Link href="/assistant" className="hover:underline">{t('nav_assistant')}</Link>
        <button onClick={() => setLang(lang === 'am' ? 'en' : 'am')} className="rounded border border-emerald-800/50 px-2 py-1">
          {t('switch_lang')}
        </button>
      </nav>
    </div>
  );
}
