import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export function ContactPage() {
  const { t } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg(t.contact.errRequired);
      return;
    }

    if (email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!emailOk) {
        setErrorMsg(t.contact.errEmail);
        return;
      }
    }

    setSent(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const inputClass =
    'rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';

  return (
    <div className="py-section bg-light-surface">
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* CONTACT DETAILS & MAP PLACEHOLDER */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {t.contact.eyebrow}
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              {t.contact.pageTitle}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {t.contact.pageDesc}
            </p>
          </div>

          <div className="p-gutter-lg bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                business
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-sm text-light-secondary uppercase">
                  {t.contact.lblBusiness}
                </span>
                <span className="font-body text-body-lg text-light-on-surface">
                  Maison de Couture TZ
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-sm text-light-secondary uppercase">
                  {t.contact.lblLocation}
                </span>
                <span className="font-body text-body-lg text-light-on-surface">
                  {t.contact.valLocation}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                call
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-sm text-light-secondary uppercase">
                  {t.contact.lblPhone}
                </span>
                <span className="font-body text-body-lg text-light-on-surface tabular-nums" dir="ltr">
                  +213 XX XX XX XX
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                chat
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-sm text-light-secondary uppercase">
                  WhatsApp
                </span>
                <span className="font-body text-body-lg text-light-on-surface tabular-nums" dir="ltr">
                  +213 XX XX XX XX
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                aria-hidden="true"
              >
                photo_camera
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-sm text-light-secondary uppercase">
                  Instagram
                </span>
                <span className="font-body text-body-lg text-light-on-surface" dir="ltr">
                  @maison_de_couture_tz
                </span>
              </div>
            </div>
          </div>

          {/* GOOGLE MAPS PLACEHOLDER */}
          <div className="aspect-[16/9] bg-soft-beige border border-light-outline-variant rounded flex flex-col items-center justify-center p-gutter-lg text-center gap-gutter-xs">
            <span
              className="material-symbols-outlined text-headline-lg text-light-secondary"
              aria-hidden="true"
            >
              map
            </span>
            <span className="font-headline text-title-md text-light-on-surface">
              {t.contact.mapTitle}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              {t.contact.mapDesc}
            </span>
            <a
              href="https://maps.google.com/?q=Ouled+Salama,+Blida,+Algeria"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-xs font-body text-label-sm text-light-secondary underline underline-offset-4 hover:text-light-primary"
            >
              {t.contact.mapCta}
            </a>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="lg:col-span-7">
          {sent && (
            <div
              role="status"
              className="p-gutter-xl bg-light-surface-container-low border border-light-secondary rounded flex flex-col gap-gutter-sm mb-gutter-lg"
            >
              <div className="flex items-center gap-gutter-sm text-light-secondary">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  check_circle
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  {t.contact.confTitle}
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.contact.confDesc}
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-gutter-lg md:p-gutter-xl bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-gutter-md"
          >
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {t.contact.formTitle}
            </h2>

            {errorMsg && (
              <div
                role="alert"
                className="p-gutter-md bg-light-error-container text-light-on-error-container rounded-sm font-body text-body-md flex items-center gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  error
                </span>
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.contact.fName}
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.contact.fPhone}
                </span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                {t.contact.fEmail}
              </span>
              <input
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                {t.contact.fSubject}
              </span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                {t.contact.fMessage}
              </span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="pt-gutter-sm">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span>{t.contact.submitBtn}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
