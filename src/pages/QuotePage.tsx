import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export function QuotePage() {
  const { t, quotePreset, setQuotePreset } = useApp();

  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [clientType, setClientType] = useState<'small' | 'large'>(
    quotePreset.clientType ?? 'small'
  );
  const [garment, setGarment] = useState(quotePreset.garment ?? '');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [sizes, setSizes] = useState('');
  const [colors, setColors] = useState('');
  const [fabric, setFabric] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [fileName, setFileName] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (quotePreset.clientType) {
      setClientType(quotePreset.clientType);
    }
    if (quotePreset.garment) {
      setGarment(quotePreset.garment);
    }
  }, [quotePreset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !company.trim() ||
      !contact.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !garment.trim() ||
      !description.trim() ||
      !quantity.trim()
    ) {
      setErrorMsg(t.devis.errRequired);
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      setErrorMsg(t.devis.errEmail);
      return;
    }

    const qtyNum = Number(quantity);
    if (Number.isNaN(qtyNum) || qtyNum < 1) {
      setErrorMsg(t.devis.errQty);
      return;
    }

    const refCode = `TZ-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refCode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setCompany('');
    setContact('');
    setPhone('');
    setEmail('');
    setClientType('small');
    setGarment('');
    setDescription('');
    setQuantity('');
    setSizes('');
    setColors('');
    setFabric('');
    setDeliveryDate('');
    setFileName('');
    setNotes('');
    setErrorMsg(null);
    setSubmittedRef(null);
    setQuotePreset({});
  };

  const inputClass =
    'rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';

  return (
    <div className="py-section bg-light-surface">
      <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
            {t.devis.eyebrow}
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            {t.devis.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {t.devis.pageDesc}
          </p>
        </div>

        {submittedRef ? (
          <div
            role="status"
            className="p-gutter-xl bg-light-surface-container-low border border-light-secondary rounded flex flex-col gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm text-light-secondary">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                check_circle
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {t.devis.confTitle}
              </h2>
            </div>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {t.devis.confDesc}
            </p>
            <div className="flex items-center gap-gutter-sm text-body-md text-light-on-surface">
              <span className="text-light-secondary">{t.devis.confRefLabel} :</span>
              <span className="font-semibold tabular-nums">{submittedRef}</span>
            </div>
            <div>
              <button
                type="button"
                onClick={handleReset}
                className="px-gutter-lg py-gutter-sm rounded-sm border border-light-primary text-light-on-surface font-body text-label-lg hover:bg-light-surface-container cursor-pointer transition-colors duration-state-change"
              >
                {t.devis.confNew}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-gutter-lg md:p-gutter-xl bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-gutter-lg"
          >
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
                  {t.devis.fCompany}
                </span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fContact}
                </span>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fPhone}
                </span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  placeholder={t.devis.pPhone}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fEmail}
                </span>
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fClientType}
                </span>
                <select
                  required
                  value={clientType}
                  onChange={(e) => setClientType(e.target.value as 'small' | 'large')}
                  className={inputClass}
                >
                  <option value="small">{t.devis.optSmall}</option>
                  <option value="large">{t.devis.optLarge}</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fGarment}
                </span>
                <input
                  type="text"
                  required
                  placeholder={t.devis.pGarment}
                  value={garment}
                  onChange={(e) => setGarment(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                {t.devis.fDesc}
              </span>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fQty}
                </span>
                <input
                  type="number"
                  min={1}
                  required
                  placeholder={t.devis.pQty}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className={`${inputClass} tabular-nums`}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fSizes}
                </span>
                <input
                  type="text"
                  placeholder={t.devis.pSizes}
                  value={sizes}
                  onChange={(e) => setSizes(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fColors}
                </span>
                <input
                  type="text"
                  placeholder={t.devis.pColors}
                  value={colors}
                  onChange={(e) => setColors(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fFabric}
                </span>
                <input
                  type="text"
                  placeholder={t.devis.pFabric}
                  value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.devis.fDate}
                </span>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                {t.devis.fRef}
              </span>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface file:mr-4 file:py-1 file:px-3 file:rounded-sm file:border-0 file:bg-soft-beige file:text-light-on-surface file:font-body file:text-label-sm"
              />
              {fileName && (
                <span className="font-body text-label-sm text-light-secondary">
                  {t.devis.fRefSelected} : {fileName}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-light-on-surface">
                {t.devis.fNotes}
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {t.devis.formNotice}
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span>{t.devis.submitBtn}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
