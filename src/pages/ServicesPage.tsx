import React from 'react';
import { useApp } from '../context/AppContext';
import { ResilientImage } from '../components/ResilientImage';

export function ServicesPage() {
  const { t, navigate } = useApp();

  const handleSelectService = (id: string, title: string) => {
    if (id === 'wholesale') {
      navigate('devis', { clientType: 'large', garment: title });
    } else if (id === 'brands' || id === 'small-batch') {
      navigate('devis', { clientType: 'small', garment: title });
    } else {
      navigate('devis', { garment: title });
    }
  };

  return (
    <div>
      {/* PAGE HEADER */}
      <section className="py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.services.eyebrow}
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {t.services.pageTitle}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {t.services.pageDesc}
            </p>
          </div>
        </div>
      </section>

      {/* 6 STRUCTURED SERVICE CARDS */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {t.services.items.map((service) => (
            <article
              key={service.id}
              className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden h-full"
            >
              <ResilientImage
                src={service.image}
                alt={service.alt}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    {service.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {service.desc}
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-light-outline-variant">
                  <a
                    href="#/devis"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectService(service.id, service.title);
                    }}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span>{t.common.ctaQuote}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl-flip"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
