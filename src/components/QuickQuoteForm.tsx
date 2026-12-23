import { useState } from 'react';
import { Calendar, MapPin, MessageCircle, Users } from 'lucide-react';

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
  const [passengers, setPassengers] = useState('8 Guests');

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
    const lines = [
      'OM Sai Ram 🙏',
      '*New Trip Quote Request — Sri Sai Travels*',
      name ? `• Name: ${name}` : null,
      phone ? `• Phone: ${phone}` : null,
      `• Pickup: ${pickup || 'Ongole'}`,
      `• Destination: ${destination || 'Outstation'}`,
      date ? `• Travel Date: ${date}` : null,
      `• Vehicle: ${vehicle}`,
      `• Passengers: ${passengers}`,
    ].filter(Boolean);

    const url = `https://wa.me/919492549639?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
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
            Your Name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ramesh"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F6F2EB] placeholder-[#6F665B] outline-none transition focus:border-[#D4AF6A]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            Mobile Number
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98480 XXXXX"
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
            Destination
          </span>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#16130F] px-3.5 py-2.5 text-sm text-[#F6F2EB] outline-none transition focus:border-[#D4AF6A]"
          >
            <option value="Srisailam / Mahanandi / Yaganti">Srisailam / Mahanandi / Yaganti</option>
            <option value="Tirupati / Tirumala / Kanipakam">Tirupati / Tirumala / Kanipakam</option>
            <option value="Vijayawada / Kanaka Durga">Vijayawada / Kanaka Durga</option>
            <option value="Hyderabad / RGIA Airport">Hyderabad / RGIA Airport</option>
            <option value="Arunachalam / Tamil Nadu">Arunachalam / Tamil Nadu</option>
            <option value="Kerala / Shirdi / All-India Tour">Kerala / Shirdi / All-India Tour</option>
            <option value="Wedding / Local Event">Wedding / Local Event</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#A69C8E] uppercase">
            <Calendar className="h-3 w-3 text-[#D4AF6A]" />
            Travel Date
          </span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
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
      </div>

      <div className="mt-5">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#0B0A08] uppercase shadow-[0_12px_30px_rgba(212,175,106,0.3)] transition hover:bg-[#E5C687]"
        >
          <MessageCircle className="h-4 w-4" />
          Send Quote on WhatsApp
        </button>
      </div>
    </form>
  );
}
