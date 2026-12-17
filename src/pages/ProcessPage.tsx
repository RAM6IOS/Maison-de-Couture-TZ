import React from 'react';
import { useApp } from '../context/AppContext';

export function ProcessPage() {
  const { t, navigate } = useApp();

  return (
    <div>
      <section className="py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.processus.eyebrow}
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {t.processus.pageTitle}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {t.processus.pageDesc}
            </p>
          </div>
        </div>
      </section>

      {/* HORIZONTAL TIMELINE ON DESKTOP / VERTICAL TIMELINE ON MOBILE */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-gutter-md items-stretch">
            {t.processus.steps.map((step) => {
              const isHighlight = 'highlight' in step && step.highlight;
              return (
                <article
                  key={step.num}
                  className={`flex flex-row lg:flex-col gap-gutter-md p-gutter-md rounded ${
                    isHighlight
                      ? 'bg-light-primary-container text-light-on-primary'
                      : 'bg-light-surface-container-low border border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col items-center lg:items-start gap-gutter-xs shrink-0">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-body text-label-sm tabular-nums ${
                        isHighlight
                          ? 'bg-champagne text-light-primary'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {step.num}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h2
                      className={`font-headline text-title-md ${
                        isHighlight ? 'text-light-on-primary' : 'text-light-on-surface'
                      }`}
                    >
                      {step.title}
                    </h2>
                    <p
                      className={`font-body text-body-md ${
                        isHighlight
                          ? 'text-light-on-primary-container'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-section p-gutter-xl bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {t.processus.bottomTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.processus.bottomDesc}
              </p>
            </div>
            <a
              href="#/devis"
              onClick={(e) => {
                e.preventDefault();
                navigate('devis');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg shrink-0 whitespace-nowrap hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span>{t.common.ctaQuote}</span>
              <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
