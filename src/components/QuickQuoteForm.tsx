import { useState } from 'react';
import { Calendar, MapPin, MessageCircle, Users } from 'lucide-react';
import { trackEvent } from '../utils/track';

interface QuickQuoteFormProps {
  defaultDestination?: string;
  compact?: boolean;
}

const VEHICLE_MAX_GUESTS: Record<string, number> = {
  '12+1 Seater AC Tempo Traveller': 12,
  'Innova Crysta AC': 7,
  'Maruti Ertiga AC': 7,
  'Toyota Etios AC': 4,
  'Other / Custom Car': 12,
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
  defaultDestination = 'Srisailam / Mahanandi / Yaganti',
  compact = false,
}: QuickQuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('Ongole');
  const [destination, setDestination] = useState(defaultDestination);
  const [date, setDate] = useState('');
  const [vehicle, setVehicle] = useState('12+1 Seater AC Tempo Traveller');
  const [customVehicle, setCustomVehicle] = useState('');
  const [passengers, setPassengers] = useState('8 Guests');
  const [error, setError] = useState('');

  const today = toLocalIsoDate(0);
  const tomorrow = toLocalIsoDate(1);

  const maxGuests = VEHICLE_MAX_GUESTS[vehicle] ?? 12;
  const guestOptions = Array.from({ length: maxGuests }, (_, i) => {
    const n = i + 1;
    return n === 1 ? '1 Guest' : `${n} Guests`;
  });

  const handleVehicleChange = (nextVehicle: string) => {
    setVehicle(nextVehicle);
    const nextMax = VEHICLE_MAX_GUESTS[nextVehicle] ?? 12;
    const currentNum = parseInt(passengers, 10) || 1;
    if (currentNum > nextMax) {
      setPassengers(nextMax === 1 ? '1 Guest' : `${nextMax} Guests`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!destination.trim()) {
      setError('Please enter your destination.');
      return;
    }
    if (date && date < today) {
      setError('Please choose today or a future travel date.');
      return;
    }
    setError('');

    const vehicleLabel =
      vehicle === 'Other / Custom Car' && customVehicle.trim()
        ? `Other (${customVehicle.trim()})`
        : vehicle;

    const lines = [
      'OM Sai Ram 🙏',
      '*New Trip Quote Request — Sri Sai Travels*',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Pickup: ${pickup.trim() || 'Ongole'}`,
      `• Destination: ${destination.trim()}`,
      date ? `• Travel Date: ${date}` : null,
      `• Vehicle: ${vehicleLabel}`,
      `• Passengers: ${passengers}`,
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
            Instant WhatsApp Quote
          </p>
          <h3 className="mt-1 font-serif text-xl text-[#F6F2EB] sm:text-2xl">
            Request Your Trip Fare
          </h3>
        </div>
        <span className="rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F3DFB3] uppercase">
          24/7 Direct Owner Desk
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            Your Name *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g. Ramesh"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            Mobile Number *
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
            placeholder="e.g. 98480 12345"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            <MapPin className="h-3 w-3 text-[#D4AF6A]" />
            Pickup Location
          </span>
          <input
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Ongole / Railway Station / Bus Stand"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            <MapPin className="h-3 w-3 text-[#D4AF6A]" />
            Destination *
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
            placeholder="Type destination (e.g. Srisailam, Tirupati, Kerala)"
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
              Travel Date
            </span>
            <span className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDate(today)}
                className={`rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase transition ${
                  date === today
                    ? 'bg-[#D4AF6A] text-[#0B0A08]'
                    : 'border border-white/15 text-[#CFC7BA] hover:border-[#D4AF6A]/60'
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setDate(tomorrow)}
                className={`rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase transition ${
                  date === tomorrow
                    ? 'bg-[#D4AF6A] text-[#0B0A08]'
                    : 'border border-white/15 text-[#CFC7BA] hover:border-[#D4AF6A]/60'
                }`}
              >
                Tomorrow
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
            Vehicle &amp; Guests
          </span>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={vehicle}
              onChange={(e) => handleVehicleChange(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#16130F] px-2.5 py-2.5 text-xs text-[#F6F2EB] outline-none transition focus:border-[#D4AF6A]"
            >
              <option value="12+1 Seater AC Tempo Traveller">12+1 AC Tempo</option>
              <option value="Innova Crysta AC">Innova Crysta</option>
              <option value="Maruti Ertiga AC">Maruti Ertiga</option>
              <option value="Toyota Etios AC">Toyota Etios</option>
              <option value="Other / Custom Car">Other / Custom Car</option>
            </select>
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#16130F] px-2.5 py-2.5 text-xs text-[#F6F2EB] outline-none transition focus:border-[#D4AF6A]"
            >
              {guestOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </label>

        {vehicle === 'Other / Custom Car' && (
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
              Preferred Car / Vehicle Name
            </span>
            <input
              type="text"
              value={customVehicle}
              onChange={(e) => setCustomVehicle(e.target.value)}
              placeholder="e.g. Dzire, Crysta Hycross, SUV, or 2 cars together"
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
          Send Quote on WhatsApp
        </button>
      </div>
    </form>
  );
}
