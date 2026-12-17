import React from 'react';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { t, currentPage, navigate } = useApp();

  if (currentPage !== 'home') {
    return (
      <footer className="bg-light-surface-container border-t border-light-outline-variant py-gutter-xl">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row items-center justify-between gap-gutter-md text-center md:text-start">
          <span className="font-headline text-title-md text-light-on-surface">
            {t.common.footerCompactLeft}
          </span>
          <span className="font-body text-label-sm text-light-secondary">@maison_de_couture_tz</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-light-surface-container border-t border-light-outline-variant py-gutter-xl lg:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        {/* Mobile compact footer matching 01_Accueil_Mobile */}
        <div className="md:hidden text-center flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-light-on-surface">
            {t.common.brandName}
          </span>
          <span className="font-body text-label-sm text-light-on-surface-variant">
            {t.common.footerLocation}
          </span>
        </div>

        {/* Desktop 4-column footer matching 01_Accueil_Desktop */}
        <div className="hidden md:grid md:grid-cols-4 gap-gutter-xl">
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-headline text-title-lg text-light-on-surface">
              {t.common.brandName}
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              {t.common.footerDesc}
            </p>
            <span className="font-body text-label-sm text-light-secondary">
              {t.common.footerLocation}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-sm text-light-on-surface uppercase tracking-wider">
              {t.common.footerNav}
            </span>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('services');
              }}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {t.common.navServices}
            </a>
            <a
              href="#/realisations"
              onClick={(e) => {
                e.preventDefault();
                navigate('realisations');
              }}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {t.common.navPortfolio}
            </a>
            <a
              href="#/processus"
              onClick={(e) => {
                e.preventDefault();
                navigate('processus');
              }}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {t.common.navProcess}
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-sm text-light-on-surface uppercase tracking-wider">
              {t.common.footerCollab}
            </span>
            <a
              href="#/devis"
              onClick={(e) => {
                e.preventDefault();
                navigate('devis');
              }}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {t.common.ctaQuote}
            </a>
            <a
              href="#/a-propos"
              onClick={(e) => {
                e.preventDefault();
                navigate('a-propos');
              }}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {t.common.navAbout}
            </a>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('contact');
              }}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {t.common.navContact}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
