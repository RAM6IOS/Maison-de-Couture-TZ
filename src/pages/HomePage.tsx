import React from 'react';
import { IMAGES } from '../data/translations';
import { useApp } from '../context/AppContext';
import { ResilientImage } from '../components/ResilientImage';

export function HomePage() {
  const { t, navigate, customSlotImages } = useApp();

  const featuredSlots = [
    {
      id: 'slot-1',
      title: t.home.port1Title,
      desc: t.home.port1Desc,
    },
    {
      id: 'slot-2',
      title: t.home.port2Title,
      desc: t.home.port2Desc,
    },
    {
      id: 'slot-3',
      title: t.home.port3Title,
      desc: t.home.port3Desc,
    },
  ];

  return (
    <div>
      {/* HERO SECTION (Desktop Split + Mobile Stacked) */}
      <section className="relative bg-light-primary-container text-light-on-primary overflow-hidden">
        {/* Mobile Hero Image */}
        <div className="lg:hidden aspect-[16/10] w-full overflow-hidden">
          <ResilientImage
            src={IMAGES.heroAtelier}
            alt="Atelier de confection Maison de Couture TZ"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 lg:min-h-[600px] items-stretch">
          <div className="lg:col-span-6 px-gutter-md py-gutter-xl lg:px-page-margin lg:py-section flex flex-col justify-center gap-gutter-md lg:gap-gutter-lg z-10">
            <span className="font-body text-label-sm text-champagne uppercase tracking-widest hidden lg:inline">
              {t.home.heroEyebrow}
            </span>
            <span className="font-body text-label-sm text-champagne uppercase tracking-widest lg:hidden">
              {t.home.heroEyebrowMobile}
            </span>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
              {t.home.heroHeadline}
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-light-on-primary-container max-w-prose text-pretty">
              {t.home.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs lg:pt-gutter-sm">
              <a
                href="#/devis"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('devis');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-champagne text-light-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-soft-beige"
              >
                <span>{t.common.ctaQuote}</span>
                <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#/processus"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('processus');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm border border-champagne text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-light-primary"
              >
                <span>{t.home.ctaDiscover}</span>
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-6 relative min-h-[380px]">
            <ResilientImage
              src={IMAGES.heroAtelier}
              alt="Atelier de confection Maison de Couture TZ — coupe, couture et vêtements prêts à porter"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTRODUCTION TO MAISON DE COUTURE TZ */}
      <section className="px-gutter-md py-gutter-xl lg:px-0 lg:py-section bg-light-surface border-b border-light-outline-variant">
        {/* Mobile Intro */}
        <div className="lg:hidden flex flex-col gap-gutter-sm">
          <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
            {t.home.introEyebrowMobile}
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
            {t.home.introTitleMobile}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {t.home.introTextMobile}
          </p>
        </div>

        {/* Desktop Intro */}
        <div className="hidden lg:grid max-w-7xl mx-auto px-page-margin grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-5 flex flex-col gap-gutter-md">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.home.introEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {t.home.introTitle}
            </h2>
          </div>
          <div className="col-span-7 flex flex-col gap-gutter-md">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {t.home.introText1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.home.introText2}
            </p>
          </div>
        </div>
      </section>

      {/* MOBILE SEGMENTS (Visible < md, matching 01_Accueil_Mobile order) */}
      <section className="md:hidden px-gutter-md py-gutter-xl bg-light-surface-container-low flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
          {t.home.segmentsTitleMobile}
        </h2>

        <article
          onClick={() => navigate('devis', { clientType: 'small' })}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col cursor-pointer"
        >
          <ResilientImage
            src={IMAGES.segmentEmerging}
            alt="Nouvelles marques et entrepreneurs"
            className="w-full aspect-[16/9] object-cover"
          />
          <div className="p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-light-secondary uppercase">
              {t.home.segALabel}
            </span>
            <h3 className="font-headline text-title-lg text-light-on-surface">
              {t.home.segATitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.home.segADesc}
            </p>
          </div>
        </article>

        <article
          onClick={() => navigate('devis', { clientType: 'large' })}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col cursor-pointer"
        >
          <ResilientImage
            src={IMAGES.segmentWholesale}
            alt="Commerçants et grossistes"
            className="w-full aspect-[16/9] object-cover"
          />
          <div className="p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-light-secondary uppercase">
              {t.home.segBLabel}
            </span>
            <h3 className="font-headline text-title-lg text-light-on-surface">
              {t.home.segBTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.home.segBDesc}
            </p>
          </div>
        </article>
      </section>

      {/* MOBILE SERVICES QUICK LIST (Visible < md, matching 01_Accueil_Mobile) */}
      <section className="md:hidden px-gutter-md py-gutter-xl bg-light-surface border-t border-light-outline-variant flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
            {t.common.navServices}
          </h2>
          <a
            href="#/services"
            onClick={(e) => {
              e.preventDefault();
              navigate('services');
            }}
            className="font-body text-label-lg text-light-secondary"
          >
            {t.home.seeAll}
          </a>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {[t.home.srv1Title, t.home.srv2Title, t.home.srv3Mobile].map((label, idx) => (
            <a
              key={idx}
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('services');
              }}
              className="p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded flex items-center justify-between min-h-[44px]"
            >
              <span className="font-body text-title-md text-light-on-surface">{label}</span>
              <span
                className="material-symbols-outlined text-title-md text-light-secondary rtl-flip"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* DESKTOP SERVICES OVERVIEW (Visible >= md) */}
      <section className="hidden md:block py-section bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                {t.home.servicesEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                {t.home.servicesTitle}
              </h2>
            </div>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('services');
              }}
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{t.home.servicesViewAll}</span>
              <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              {
                img: IMAGES.serviceCustom,
                alt: t.home.srv1Title,
                title: t.home.srv1Title,
                desc: t.home.srv1Desc,
              },
              {
                img: IMAGES.segmentEmerging,
                alt: t.home.srv2Title,
                title: t.home.srv2Title,
                desc: t.home.srv2Desc,
              },
              {
                img: IMAGES.serviceFinishing,
                alt: t.home.srv3Title,
                title: t.home.srv3Title,
                desc: t.home.srv3Desc,
              },
            ].map((srv, idx) => (
              <article
                key={idx}
                className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden h-full"
              >
                <ResilientImage
                  src={srv.img}
                  alt={srv.alt}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {srv.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {srv.desc}
                    </p>
                  </div>
                  <a
                    href="#/devis"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('devis', { garment: srv.title });
                    }}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-secondary hover:text-light-primary pt-gutter-sm whitespace-nowrap shrink-0"
                  >
                    <span>{t.common.ctaQuote}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl-flip"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DESKTOP SEGMENTS: NOS PARTENAIRES / CLIENTS CIBLES */}
      <section className="hidden md:block py-section bg-light-surface border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.home.segmentsEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {t.home.segmentsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            <article className="flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden h-full">
              <ResilientImage
                src={IMAGES.segmentEmerging}
                alt={t.home.segATitle}
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-body text-label-sm text-light-secondary uppercase tracking-wider">
                    {t.home.segALabel}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {t.home.segATitle}
                  </h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {t.home.segADesc}
                  </p>
                </div>
                <div>
                  <a
                    href="#/devis"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('devis', { clientType: 'small' });
                    }}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span>{t.home.segACta}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl-flip"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </article>

            <article className="flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden h-full">
              <ResilientImage
                src={IMAGES.segmentWholesale}
                alt={t.home.segBTitle}
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-body text-label-sm text-light-secondary uppercase tracking-wider">
                    {t.home.segBLabel}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {t.home.segBTitle}
                  </h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {t.home.segBDesc}
                  </p>
                </div>
                <div>
                  <a
                    href="#/devis"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('devis', { clientType: 'large' });
                    }}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm border border-light-primary text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span>{t.home.segBCta}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl-flip"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FEATURED GARMENT CREATIONS */}
      <section className="hidden md:block py-section bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                {t.home.portEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                {t.home.portTitle}
              </h2>
            </div>
            <a
              href="#/realisations"
              onClick={(e) => {
                e.preventDefault();
                navigate('realisations');
              }}
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{t.home.portViewAll}</span>
              <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {featuredSlots.map((slot) => {
              const customImg = customSlotImages[slot.id];
              return (
                <article
                  key={slot.id}
                  onClick={() => navigate('realisations')}
                  className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden cursor-pointer hover:border-light-secondary transition-colors duration-state-change"
                >
                  {customImg ? (
                    <img
                      src={customImg}
                      alt={slot.title}
                      className="aspect-[4/5] w-full object-cover border-b border-light-outline-variant"
                    />
                  ) : (
                    <div className="aspect-[4/5] bg-soft-beige flex flex-col items-center justify-center p-gutter-lg text-center gap-gutter-sm border-b border-light-outline-variant">
                      <span
                        className="material-symbols-outlined text-headline-lg text-light-secondary"
                        aria-hidden="true"
                      >
                        add_photo_alternate
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        {t.home.placeholderPhoto}
                      </span>
                    </div>
                  )}
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {slot.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {slot.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS & QUALITY PREVIEW */}
      <section className="hidden md:block py-section bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                {t.home.procEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                {t.home.procTitle}
              </h2>
            </div>
            <a
              href="#/processus"
              onClick={(e) => {
                e.preventDefault();
                navigate('processus');
              }}
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{t.home.procViewAll}</span>
              <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {[
              { num: '01 · 02', title: t.home.procStep12, desc: t.home.procStep12Desc },
              { num: '03 · 04', title: t.home.procStep34, desc: t.home.procStep34Desc },
              { num: '05', title: t.home.procStep5, desc: t.home.procStep5Desc },
              { num: '06 · 07', title: t.home.procStep67, desc: t.home.procStep67Desc },
            ].map((step) => (
              <div
                key={step.num}
                className="p-gutter-lg bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-gutter-xs"
              >
                <span className="font-body text-label-sm text-light-secondary tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="px-gutter-md py-gutter-xl lg:px-0 lg:py-section bg-light-primary-container text-light-on-primary">
        {/* Mobile Banner */}
        <div className="md:hidden flex flex-col gap-gutter-md">
          <h2 className="font-headline text-display-md-mobile text-light-on-primary">
            {t.home.ctaBannerTitleMobile}
          </h2>
          <p className="font-body text-body-md text-light-on-primary-container">
            {t.home.ctaBannerDescMobile}
          </p>
          <a
            href="#/devis"
            onClick={(e) => {
              e.preventDefault();
              navigate('devis');
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-champagne text-light-primary font-body text-label-lg whitespace-nowrap shrink-0"
          >
            <span>{t.common.ctaQuote}</span>
            <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        {/* Desktop Banner */}
        <div className="hidden md:flex max-w-4xl mx-auto px-page-margin text-center flex-col items-center gap-gutter-lg">
          <span className="font-body text-label-sm text-champagne uppercase tracking-widest">
            {t.home.ctaBannerEyebrow}
          </span>
          <h2 className="font-headline text-display-md text-light-on-primary text-balance">
            {t.home.ctaBannerTitle}
          </h2>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
            {t.home.ctaBannerDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <a
              href="#/devis"
              onClick={(e) => {
                e.preventDefault();
                navigate('devis');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-champagne text-light-primary font-body text-label-lg hover:bg-soft-beige transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{t.common.ctaQuote}</span>
              <span className="material-symbols-outlined text-title-md rtl-flip" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('contact');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm border border-champagne text-light-on-primary font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{t.common.navContact}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
