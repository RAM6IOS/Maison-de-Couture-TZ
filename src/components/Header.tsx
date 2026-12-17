import React, { useState } from 'react';
import { IMAGES, PageId } from '../data/translations';
import { useApp } from '../context/AppContext';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const { lang, setLang, t, currentPage, navigate } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t.common.navHome },
    { id: 'services', label: t.common.navServices },
    { id: 'realisations', label: t.common.navPortfolio },
    { id: 'processus', label: t.common.navProcess },
    { id: 'a-propos', label: t.common.navAbout },
    { id: 'contact', label: t.common.navContact },
  ];

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    navigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <ResilientImage
            src={IMAGES.logo}
            alt="Logo Maison de Couture TZ"
            fallbackIcon="diamond"
            className="w-10 h-10 lg:w-12 lg:h-12 object-contain rounded-sm border border-light-outline-variant bg-light-surface-container-lowest p-0.5"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md lg:text-title-lg text-light-on-surface leading-tight whitespace-nowrap">
              {t.common.brandName}
            </span>
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-wider hidden lg:block whitespace-nowrap">
              {t.common.brandLocation}
            </span>
            <span className="font-body text-label-sm text-light-secondary lg:hidden whitespace-nowrap">
              {t.common.brandLocationShort}
            </span>
          </div>
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-gutter-lg">
          {navLinks.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id === 'home' ? '' : item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-primary border-b-2 border-light-secondary pb-1'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <div
            className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-gutter-xs"
            role="group"
            aria-label={t.common.langLabel}
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                lang === 'fr'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                lang === 'ar'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              AR
            </button>
          </div>

          <a
            href="#/devis"
            onClick={(e) => {
              e.preventDefault();
              handleNav('devis');
            }}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>{t.common.ctaQuote}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? t.common.menuCloseLabel : t.common.menuOpenLabel}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Menu mobile"
          className="lg:hidden bg-light-surface-container-low border-t border-light-outline-variant px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
        >
          {navLinks.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id === 'home' ? '' : item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`font-body text-label-lg py-gutter-sm px-gutter-xs rounded-sm ${
                  isActive ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#/devis"
            onClick={(e) => {
              e.preventDefault();
              handleNav('devis');
            }}
            className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg min-h-[44px]"
          >
            {t.common.ctaQuote}
          </a>
        </nav>
      )}
    </header>
  );
}
