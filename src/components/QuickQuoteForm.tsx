import { useId, useRef, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, MessageCircle, Users } from 'lucide-react';
import { WHATSAPP_BASE } from '../data/siteData';
import type { Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';

interface QuickQuoteFormProps {
  lang: Lang;
  defaultDestination?: string;
  compact?: boolean;
}

const VEHICLE_KEYS = ['tempo', 'innova', 'ertiga', 'etios', 'other'] as const;
type VehicleKey = (typeof VEHICLE_KEYS)[number];

const VEHICLE_MAX_GUESTS: Record<VehicleKey, number> = {
  tempo: 12,
  innova: 7,
  ertiga: 7,
  etios: 4,
  other: 12,
};

function toLocalIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatReadableDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dateObj = new Date(y, m - 1, d);
  const locale =
    lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : lang === 'ta' ? 'ta-IN' : 'en-IN';
  return dateObj.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function isValidIndianMobile(raw: string): boolean {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits);
}

export function QuickQuoteForm({
  lang,
  defaultDestination,
  compact = false,
}: QuickQuoteFormProps) {
  const copy = UI_COPY[lang].form;
  const aria = UI_COPY[lang].aria;
  const datalistId = useId();
  const errorId = useId();
  const dateInputId = useId();

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const destRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const returnDateRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [pickupDirty, setPickupDirty] = useState(false);
  const [destination, setDestination] = useState(defaultDestination ?? '');
  const [destDirty, setDestDirty] = useState(Boolean(defaultDestination));
  const [date, setDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [stops, setStops] = useState('');
  const [luggage, setLuggage] = useState('');
  const [vehicle, setVehicle] = useState<VehicleKey>('tempo');
  const [customVehicle, setCustomVehicle] = useState('');
  const [guestCount, setGuestCount] = useState(8);
  const [errorField, setErrorField] = useState<'name' | 'phone' | 'dest' | 'date' | 'returnDate' | null>(null);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const pickupValue = pickupDirty ? pickup : copy.defaultPickup;
  const destValue = destDirty ? destination : (defaultDestination ?? copy.defaultDest);

  const today = toLocalIsoDate(0);
  const tomorrow = toLocalIsoDate(1);
  const maxGuests = VEHICLE_MAX_GUESTS[vehicle];
  const guestOptions = Array.from({ length: maxGuests }, (_, i) => i + 1);

  const clearError = () => {
    if (error) {
      setError('');
      setErrorField(null);
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleVehicleChange = (nextVehicle: VehicleKey) => {
    setVehicle(nextVehicle);
    const nextMax = VEHICLE_MAX_GUESTS[nextVehicle];
    if (guestCount > nextMax) {
      setGuestCount(nextMax);
    }
    clearError();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(copy.errName);
      setErrorField('name');
      nameRef.current?.focus();
      return;
    }
    if (!isValidIndianMobile(phone)) {
      setError(copy.errPhone);
      setErrorField('phone');
      phoneRef.current?.focus();
      return;
    }
    if (!destValue.trim()) {
      setError(copy.errDest);
      setErrorField('dest');
      destRef.current?.focus();
      return;
    }
    if (!date || date < today) {
      setError(copy.errDate);
      setErrorField('date');
      dateRef.current?.focus();
      return;
    }
    if (returnDate && returnDate < date) {
      setError(copy.errReturnDate);
      setErrorField('returnDate');
      returnDateRef.current?.focus();
      return;
    }

    setError('');
    setErrorField(null);

    const vehicleLabel =
      vehicle === 'other' && customVehicle.trim()
        ? `${copy.vehicleOptions.other} (${customVehicle.trim()})`
        : copy.vehicleOptions[vehicle];

    const wl = copy.waLabels;
    const lines = [
      wl.greeting,
      wl.heading,
      `• ${wl.name}: ${name.trim()}`,
      `• ${wl.phone}: ${phone.trim()}`,
      `• ${wl.pickup}: ${pickupValue.trim() || copy.defaultPickup}`,
      `• ${wl.destination}: ${destValue.trim()}`,
      `• ${wl.date}: ${formatReadableDate(date, lang)}`,
      returnDate ? `• ${wl.returnDate}: ${formatReadableDate(returnDate, lang)}` : null,
      stops.trim() ? `• ${wl.stops}: ${stops.trim()}` : null,
      luggage.trim() ? `• ${wl.luggage}: ${luggage.trim()}` : null,
      `• ${wl.vehicle}: ${vehicleLabel}`,
      `• ${wl.passengers}: ${guestCount === 1 ? copy.guestOne : copy.guestMany(guestCount)}`,
    ].filter(Boolean);

    trackEvent('quote_draft_open', 'quote_form');
    const url = `${WHATSAPP_BASE}${encodeURIComponent(lines.join('\n'))}`;
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl border border-[#E28F6E]/25 bg-[#19120F]/95 text-left shadow-[0_24px_60px_rgba(0,0,0,0.6)] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
            {copy.eyebrow}
          </p>
          <h3 className="mt-1 font-serif text-xl text-[#FAF3EC] sm:text-2xl">
            {copy.title}
          </h3>
        </div>
        <span className="rounded-full border border-[#E28F6E]/30 bg-[#E28F6E]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F4C9B6] uppercase">
          {copy.badge}
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            {copy.nameLabel}
          </span>
          <input
            ref={nameRef}
            type="text"
            required
            autoComplete="name"
            aria-invalid={errorField === 'name'}
            aria-describedby={errorField === 'name' ? errorId : undefined}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError();
            }}
            placeholder={copy.namePlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E] aria-[invalid=true]:border-amber-400"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            {copy.phoneLabel}
          </span>
          <input
            ref={phoneRef}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={16}
            aria-invalid={errorField === 'phone'}
            aria-describedby={errorField === 'phone' ? errorId : undefined}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError();
            }}
            placeholder={copy.phonePlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E] aria-[invalid=true]:border-amber-400"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            <MapPin className="h-3 w-3 text-[#E28F6E]" aria-hidden="true" />
            {copy.pickupLabel}
          </span>
          <input
            type="text"
            value={pickupValue}
            onChange={(e) => {
              setPickupDirty(true);
              setPickup(e.target.value);
              clearError();
            }}
            placeholder={copy.pickupPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            <MapPin className="h-3 w-3 text-[#E28F6E]" aria-hidden="true" />
            {copy.destLabel}
          </span>
          <input
            ref={destRef}
            type="text"
            required
            list={datalistId}
            aria-invalid={errorField === 'dest'}
            aria-describedby={errorField === 'dest' ? errorId : undefined}
            value={destValue}
            onChange={(e) => {
              setDestDirty(true);
              setDestination(e.target.value);
              clearError();
            }}
            placeholder={copy.destPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E] aria-[invalid=true]:border-amber-400"
          />
          <datalist id={datalistId}>
            {copy.destSuggestions.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </label>

        {/* Buttons sit outside <label> for valid HTML semantics */}
        <div className="block">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor={dateInputId}
              className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase"
            >
              <Calendar className="h-3 w-3 text-[#E28F6E]" aria-hidden="true" />
              {copy.dateLabel}
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDate(today);
                  if (returnDate && returnDate < today) setReturnDate('');
                  clearError();
                }}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase transition ${
                  date === today
                    ? 'bg-[#E28F6E] text-[#120D0B]'
                    : 'border border-white/15 text-[#D6C9BE] hover:border-[#E28F6E]/60'
                }`}
              >
                {copy.today}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDate(tomorrow);
                  if (returnDate && returnDate < tomorrow) setReturnDate('');
                  clearError();
                }}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase transition ${
                  date === tomorrow
                    ? 'bg-[#E28F6E] text-[#120D0B]'
                    : 'border border-white/15 text-[#D6C9BE] hover:border-[#E28F6E]/60'
                }`}
              >
                {copy.tomorrow}
              </button>
            </div>
          </div>
          <input
            id={dateInputId}
            ref={dateRef}
            type="date"
            min={today}
            required
            aria-invalid={errorField === 'date'}
            aria-describedby={errorField === 'date' ? errorId : undefined}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (returnDate && returnDate < e.target.value) setReturnDate('');
              clearError();
            }}
            className="w-full rounded-xl border border-white/15 bg-[#1D1512] px-3.5 py-2.5 text-sm text-[#FAF3EC] [color-scheme:dark] outline-none transition focus:border-[#E28F6E] aria-[invalid=true]:border-amber-400"
          />
        </div>

        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            {copy.returnDateLabel}
          </span>
          <input
            ref={returnDateRef}
            type="date"
            min={date || today}
            aria-invalid={errorField === 'returnDate'}
            aria-describedby={errorField === 'returnDate' ? errorId : undefined}
            value={returnDate}
            onChange={(e) => {
              setReturnDate(e.target.value);
              clearError();
            }}
            className="w-full rounded-xl border border-white/15 bg-[#1D1512] px-3.5 py-2.5 text-sm text-[#FAF3EC] [color-scheme:dark] outline-none transition focus:border-[#E28F6E] aria-[invalid=true]:border-amber-400"
          />
        </label>

        {/* Separate accessible labels for both <select> controls */}
        <fieldset className="block">
          <legend className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            <Users className="h-3 w-3 text-[#E28F6E]" aria-hidden="true" />
            {copy.vehicleGuestsLabel}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label={aria.selectVehicle}
              value={vehicle}
              onChange={(e) => handleVehicleChange(e.target.value as VehicleKey)}
              className="w-full rounded-xl border border-white/15 bg-[#1D1512] px-2.5 py-2.5 text-xs text-[#FAF3EC] outline-none transition focus:border-[#E28F6E]"
            >
              {VEHICLE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {copy.vehicleOptions[key]}
                </option>
              ))}
            </select>
            <select
              aria-label={aria.selectGuests}
              value={guestCount}
              onChange={(e) => {
                setGuestCount(Number(e.target.value));
                clearError();
              }}
              className="w-full rounded-xl border border-white/15 bg-[#1D1512] px-2.5 py-2.5 text-xs text-[#FAF3EC] outline-none transition focus:border-[#E28F6E]"
            >
              {guestOptions.map((n) => (
                <option key={n} value={n}>
                  {n === 1 ? copy.guestOne : copy.guestMany(n)}
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            {copy.stopsLabel}
          </span>
          <input
            type="text"
            value={stops}
            onChange={(e) => { setStops(e.target.value); clearError(); }}
            placeholder={copy.stopsPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E]"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
            {copy.luggageLabel}
          </span>
          <input
            type="text"
            value={luggage}
            onChange={(e) => { setLuggage(e.target.value); clearError(); }}
            placeholder={copy.luggagePlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E]"
          />
        </label>

        {vehicle === 'other' && (
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A6978C] uppercase">
              {copy.customCarLabel}
            </span>
            <input
              type="text"
              value={customVehicle}
              onChange={(e) => {
                setCustomVehicle(e.target.value);
                clearError();
              }}
              placeholder={copy.customCarPlaceholder}
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#FAF3EC] placeholder-[#A09084] outline-none transition focus:border-[#E28F6E]"
            />
          </label>
        )}
      </div>

      {error && (
        <p id={errorId} className="mt-3 text-xs font-medium text-amber-400" role="alert">
          {error}
        </p>
      )}

      {submittedUrl && (
        <div
          role="status"
          className="mt-4 rounded-2xl border border-emerald-500/35 bg-emerald-950/35 p-4 text-xs text-emerald-200"
        >
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold text-white">{copy.readyTitle}</p>
              <p className="mt-1 text-emerald-200/90">{copy.sendInstruction}</p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#08120B] uppercase transition hover:bg-[#34e073]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {copy.openWhatsapp}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="mt-5">
        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E28F6E] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#120D0B] uppercase shadow-[0_12px_30px_rgba(226,143,110,0.3)] transition hover:bg-[#EEA689]"
        >
          <MessageCircle className="h-4 w-4" />
          {copy.submit}
        </button>
      </div>
    </form>
  );
}
