import React, { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

type PortfolioFilter = 'all' | 'collections' | 'details' | 'finished' | 'workshop';

export function PortfolioPage() {
  const { t, customSlotImages, setCustomSlotImage } = useApp();
  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);

  const filterButtons: { id: PortfolioFilter; label: string }[] = [
    { id: 'all', label: t.realisations.filters.all },
    { id: 'collections', label: t.realisations.filters.collections },
    { id: 'details', label: t.realisations.filters.details },
    { id: 'finished', label: t.realisations.filters.finished },
    { id: 'workshop', label: t.realisations.filters.workshop },
  ];

  const categoryLabels: Record<Exclude<PortfolioFilter, 'all'>, string> = {
    collections: t.realisations.filters.collections,
    details: t.realisations.filters.details,
    finished: t.realisations.filters.finished,
    workshop: t.realisations.filters.workshop,
  };

  const visibleItems = t.realisations.items.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const handleSlotUploadClick = (slotId: string) => {
    setActiveSlotId(slotId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeSlotId) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomSlotImage(activeSlotId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-hidden="true"
        onChange={handleFileChange}
      />

      <section className="py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-md">
          <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
            {t.realisations.eyebrow}
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            {t.realisations.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            {t.realisations.pageDesc}
          </p>

          {/* FILTER CHIPS */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm"
            role="group"
            aria-label="Filtrer les réalisations"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center px-gutter-md py-gutter-sm rounded-full font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDITABLE PLACEHOLDER GALLERY */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
          {visibleItems.map((item) => {
            const customImg = customSlotImages[item.id];
            const slotBg =
              item.tone === 'beige' ? 'bg-soft-beige' : 'bg-light-surface-container';

            return (
              <article
                key={item.id}
                className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden"
              >
                {customImg ? (
                  <div className="relative aspect-[4/5] border-b border-light-outline-variant group">
                    <img
                      src={customImg}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-gutter-sm bg-light-primary/80 flex items-center justify-between gap-gutter-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-state-change">
                      <button
                        type="button"
                        onClick={() => handleSlotUploadClick(item.id)}
                        className="font-body text-label-sm text-light-on-primary hover:text-champagne cursor-pointer"
                      >
                        {t.realisations.uploadHint}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomSlotImage(item.id, null)}
                        className="font-body text-label-sm text-champagne hover:text-light-on-primary cursor-pointer"
                      >
                        {t.realisations.resetPhoto}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSlotUploadClick(item.id)}
                    className={`aspect-[4/5] ${slotBg} flex flex-col items-center justify-center p-gutter-xl text-center gap-gutter-sm border-b border-light-outline-variant hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer w-full`}
                  >
                    <span
                      className="material-symbols-outlined text-display-md text-light-secondary"
                      aria-hidden="true"
                    >
                      add_photo_alternate
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      {item.slotLabel}
                    </span>
                    <span className="font-body text-label-sm text-light-secondary underline underline-offset-4">
                      {t.realisations.uploadHint}
                    </span>
                  </button>
                )}

                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-sm text-light-secondary uppercase">
                    {categoryLabels[item.category]}
                  </span>
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    {item.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
