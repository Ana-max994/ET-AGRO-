"use client";
import { createContext, useContext, useMemo, useState } from 'react';

type Lang = 'am' | 'en';

type Strings = Record<string, { am: string; en: string }>;

const STRINGS: Strings = {
  nav_detect: { am: 'የበሽታ መለያያ', en: 'Disease Detector' },
  nav_soil: { am: 'አፈር ምክር', en: 'Soil Advisor' },
  nav_weather: { am: 'አየር ንብረት', en: 'Weather' },
  nav_market: { am: 'ገበያ', en: 'Market' },
  nav_assistant: { am: 'አጋዥ ኤ.አይ.', en: 'AI Assistant' },
  switch_lang: { am: 'English', en: 'አማርኛ' },
};

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (v: Lang) => void;
  t: (k: keyof typeof STRINGS) => string;
}>({ lang: 'am', setLang: () => {}, t: () => '' });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('am');
  const t = useMemo(() => (k: keyof typeof STRINGS) => STRINGS[k][lang], [lang]);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
