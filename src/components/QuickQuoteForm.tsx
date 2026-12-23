import { useState } from 'react';
import { Calendar, MapPin, MessageCircle, Users } from 'lucide-react';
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

export function QuickQuoteForm({
  lang,
  defaultDestination = 'Srisailam / Mahanandi / Yaganti',
  compact = false,
}: QuickQuoteFormProps) {
  const copy = UI_COPY[lang].form;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('Ongole');
  const [destination, setDestination] = useState(defaultDestination);
  const [date, setDate] = useState('');
  const [vehicle, setVehicle] = useState<VehicleKey>('tempo');
  const [customVehicle, setCustomVehicle] = useState('');
  const [guestCount, setGuestCount] = useState(8);
  const [error, setError] = useState('');

  const today = toLocalIsoDate(0);
  const tomorrow = toLocalIsoDate(1);
  const maxGuests = VEHICLE_MAX_GUESTS[vehicle];
  const guestOptions = Array.from({ length: maxGuests }, (_, i) => i + 1);

  const handleVehicleChange = (nextVehicle: VehicleKey) => {
    setVehicle(nextVehicle);
    const nextMax = VEHICLE_MAX_GUESTS[nextVehicle];
    if (guestCount > nextMax) {
      setGuestCount(nextMax);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError(copy.errName);
      return;
    }
    if (digits.length < 10) {
      setError(copy.errPhone);
      return;
    }
    if (!destination.trim()) {
      setError(copy.errDest);
      return;
    }
    if (date && date < today) {
      setError(copy.errDate);
      return;
    }
    setError('');

    const vehicleLabel =
      vehicle === 'other' && customVehicle.trim()
        ? `Other (${customVehicle.trim()})`
        : UI_COPY.en.form.vehicleOptions[vehicle];

    const lines = [
      'OM Sai Ram 🙏',
      '*New Trip Quote Request — Sri Sai Travels*',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Pickup: ${pickup.trim() || 'Ongole'}`,
      `• Destination: ${destination.trim()}`,
      date ? `• Travel Date: ${date}` : null,
      `• Vehicle: ${vehicleLabel}`,
      `• Passengers: ${guestCount === 1 ? '1 Guest' : `${guestCount} Guests`}`,
    ].filter(Boolean);

    trackEvent('whatsapp_click', 'quote_form');
    const url = `https://wa.me/919492549639?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl border border-[#D4AF6A]/25 bg-[#12100D]/90 text-left shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
            {copy.eyebrow}
          </p>
          <h3 className="mt-1 font-serif text-xl text-[#F6F2EB] sm:text-2xl">
            {copy.title}
          </h3>
        </div>
        <span className="rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F3DFB3] uppercase">
          {copy.badge}
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            {copy.nameLabel}
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder={copy.namePlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            {copy.phoneLabel}
          </span>
          <input
            type="tel"
            required
            maxLength={15}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (error) setError('');
            }}
            placeholder={copy.phonePlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            <MapPin className="h-3 w-3 text-[#D4AF6A]" />
            {copy.pickupLabel}
          </span>
          <input
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder={copy.pickupPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            <MapPin className="h-3 w-3 text-[#D4AF6A]" />
            {copy.destLabel}
          </span>
          <input
            type="text"
            required
            list="destination-suggestions"
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              if (error) setError('');
            }}
            placeholder={copy.destPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
          <datalist id="destination-suggestions">
            <option value="Srisailam / Mahanandi / Yaganti" />
            <option value="Tirupati / Tirumala / Kanipakam" />
            <option value="Vijayawada / Kanaka Durga" />
            <option value="Hyderabad / RGIA Airport" />
            <option value="Arunachalam / Tamil Nadu" />
            <option value="Kerala / Shirdi / All-India Tour" />
          </datalist>
        </label>

        <label className="block">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
              <Calendar className="h-3 w-3 text-[#D4AF6A]" />
              {copy.dateLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDate(today)}
                className={`cursor-pointer rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase transition ${
                  date === today
                    ? 'bg-[#D4AF6A] text-[#0B0A08]'
                    : 'border border-white/15 text-[#CFC7BA] hover:border-[#D4AF6A]/60'
                }`}
              >
                {copy.today}
              </button>
              <button
                type="button"
                onClick={() => setDate(tomorrow)}
                className={`cursor-pointer rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase transition ${
                  date === tomorrow
                    ? 'bg-[#D4AF6A] text-[#0B0A08]'
                    : 'border border-white/15 text-[#CFC7BA] hover:border-[#D4AF6A]/60'
                }`}
              >
                {copy.tomorrow}
              </button>
            </span>
          </div>
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (error) setError('');
            }}
            className="w-full rounded-xl border border-white/15 bg-[#16130F] px-3.5 py-2.5 text-sm text-[#F6F2EB] [color-scheme:dark] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            <Users className="h-3 w-3 text-[#D4AF6A]" />
            {copy.vehicleGuestsLabel}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={vehicle}
              onChange={(e) => handleVehicleChange(e.target.value as VehicleKey)}
              className="w-full rounded-xl border border-white/15 bg-[#16130F] px-2.5 py-2.5 text-xs text-[#F6F2EB] outline-none transition focus:border-[#D4AF6A]"
            >
              {VEHICLE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {copy.vehicleOptions[key]}
                </option>
              ))}
            </select>
            <select
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full rounded-xl border border-white/15 bg-[#16130F] px-2.5 py-2.5 text-xs text-[#F6F2EB] outline-none transition focus:border-[#D4AF6A]"
            >
              {guestOptions.map((n) => (
                <option key={n} value={n}>
                  {n === 1 ? copy.guestOne : copy.guestMany(n)}
                </option>
              ))}
            </select>
          </div>
        </label>

        {vehicle === 'other' && (
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
              {copy.customCarLabel}
            </span>
            <input
              type="text"
              value={customVehicle}
              onChange={(e) => setCustomVehicle(e.target.value)}
              placeholder={copy.customCarPlaceholder}
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
            />
          </label>
        )}
      </div>

      {error && (
        <p className="mt-3 text-xs font-medium text-[#F59E0B]" role="alert">
          {error}
        </p>
      )}

      <div className="mt-5">
        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#0B0A08] uppercase shadow-[0_12px_30px_rgba(212,175,106,0.3)] transition hover:bg-[#E5C687]"
        >
          <MessageCircle className="h-4 w-4" />
          {copy.submit}
        </button>
      </div>
    </form>
  );
}
