import React, { createContext, useContext, useEffect, useState } from 'react';
import { Lang, PageId, translations } from '../data/translations';

interface QuotePreset {
  clientType?: 'small' | 'large';
  garment?: string;
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof translations)['fr'] | (typeof translations)['ar'];
  currentPage: PageId;
  navigate: (page: PageId, preset?: QuotePreset) => void;
  quotePreset: QuotePreset;
  setQuotePreset: (preset: QuotePreset) => void;
  customSlotImages: Record<string, string>;
  setCustomSlotImage: (slotId: string, dataUrl: string | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const HASH_TO_PAGE: Record<string, PageId> = {
  '': 'home',
  '#/': 'home',
  '#/accueil': 'home',
  '#/services': 'services',
  '#/realisations': 'realisations',
  '#/processus': 'processus',
  '#/devis': 'devis',
  '#/a-propos': 'a-propos',
  '#/contact': 'contact',
};

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#/',
  services: '#/services',
  realisations: '#/realisations',
  processus: '#/processus',
  devis: '#/devis',
  'a-propos': '#/a-propos',
  contact: '#/contact',
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('tz_lang');
      return saved === 'ar' ? 'ar' : 'fr';
    } catch {
      return 'fr';
    }
  });

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    const hash = window.location.hash;
    return HASH_TO_PAGE[hash] ?? 'home';
  });

  const [quotePreset, setQuotePreset] = useState<QuotePreset>({});

  const [customSlotImages, setCustomSlotImages] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('tz_portfolio_images');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('tz_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      const page = HASH_TO_PAGE[window.location.hash] ?? 'home';
      setCurrentPage(page);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
  };

  const navigate = (page: PageId, preset?: QuotePreset) => {
    if (preset) {
      setQuotePreset(preset);
    }
    setCurrentPage(page);
    const nextHash = PAGE_TO_HASH[page];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setCustomSlotImage = (slotId: string, dataUrl: string | null) => {
    setCustomSlotImages((prev) => {
      const next = { ...prev };
      if (dataUrl === null) {
        delete next[slotId];
      } else {
        next[slotId] = dataUrl;
      }
      try {
        localStorage.setItem('tz_portfolio_images', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const t = translations[lang];

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        currentPage,
        navigate,
        quotePreset,
        setQuotePreset,
        customSlotImages,
        setCustomSlotImage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
