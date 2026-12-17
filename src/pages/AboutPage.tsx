import React from 'react';
import { IMAGES } from '../data/translations';
import { useApp } from '../context/AppContext';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  const { t } = useApp();

  return (
    <div>
      <section className="py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.about.eyebrow}
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {t.about.pageTitle}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {t.about.intro1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.about.intro2}
            </p>
          </div>
          <div className="lg:col-span-6">
            <ResilientImage
              src={IMAGES.aboutAtelier}
              alt="Atelier Maison de Couture TZ"
              className="w-full aspect-[16/10] object-cover rounded border border-light-outline-variant"
            />
          </div>
        </div>
      </section>

      {/* PHILOSOPHY & CRAFTSMANSHIP */}
      <section className="py-section bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {t.about.philosophies.map((ph, idx) => (
            <div
              key={idx}
              className="p-gutter-lg bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-gutter-sm"
            >
              <span
                className="material-symbols-outlined text-headline-md text-light-secondary"
                aria-hidden="true"
              >
                {ph.icon}
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">{ph.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{ph.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EDITABLE TEAM SECTION */}
      <section className="py-section bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.about.teamEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              {t.about.teamTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.about.teamDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {t.about.team.map((member, idx) => (
              <article
                key={idx}
                className="p-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded flex flex-col gap-gutter-sm"
              >
                <div className="aspect-[4/3] bg-soft-beige rounded-sm flex items-center justify-center border border-light-outline-variant">
                  <span
                    className="material-symbols-outlined text-headline-lg text-light-secondary"
                    aria-hidden="true"
                  >
                    person
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {member.name}
                </h3>
                <span className="font-body text-label-sm text-light-secondary">
                  {member.role}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {member.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
