import { useState } from 'react';
import { Check, Copy, ExternalLink, Star } from 'lucide-react';
import { GOOGLE_REVIEW_URL } from '../data/siteData';
import type { Lang } from '../data/translations';
import {
  buildReviewSuggestion,
  randomReviewSeed,
  REVIEW_PAGE_COPY,
  REVIEW_TRIPS,
  REVIEW_VEHICLES,
} from '../data/reviewCopy';
import { WhatsAppGlyph } from './Icons';

interface ReviewPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function ReviewPage({ lang, onNavigate }: ReviewPageProps) {
  const c = REVIEW_PAGE_COPY[lang];
  const [tripId, setTripId] = useState(REVIEW_TRIPS[0].id);
  const [vehicleId, setVehicleId] = useState(REVIEW_VEHICLES[0].id);
  const [customTrip, setCustomTrip] = useState('');
  const [customVehicle, setCustomVehicle] = useState('');
  const [seed, setSeed] = useState(() => randomReviewSeed());
  const [copiedState, setCopiedState] = useState<'idle' | 'copy' | 'open'>('idle');

  const suggestion = buildReviewSuggestion(tripId, vehicleId, seed, customTrip, customVehicle);
  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(c.whatsappText)}`;

  const handleSelectTrip = (id: string) => {
    setTripId(id);
    setSeed((prev) => randomReviewSeed(prev));
  };

  const handleSelectVehicle = (id: string) => {
    setVehicleId(id);
    setSeed((prev) => randomReviewSeed(prev));
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handleCopyOnly = async () => {
    await copyText(suggestion);
    setCopiedState('copy');
    window.setTimeout(() => setCopiedState('idle'), 2200);
  };

  const handleCopyAndOpen = async () => {
    await copyText(suggestion);
    setCopiedState('open');
    window.open(GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => setCopiedState('idle'), 3000);
  };

  return (
    <main className="min-h-[82vh] bg-[#120D0B] px-4 pb-16 pt-24 text-[#FAF5EE] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mb-5 inline-flex items-center text-xs font-medium uppercase tracking-[0.18em] text-[#D4956E] transition hover:text-[#E5B08B]"
        >
          {c.backHome}
        </button>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left column: Header + Trip & Vehicle selectors */}
          <div className="rounded-3xl border border-[#D4956E]/25 bg-[#1B130F] p-6 shadow-2xl sm:p-8 lg:col-span-7">
            <div className="mb-2 flex items-center gap-1.5 text-[#D4956E]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-[#D4956E] text-[#D4956E]" />
              ))}
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4956E]">
              {c.eyebrow}
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-[#FAF5EE] sm:text-4xl">
              {c.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#E7DACB]/80">
              {c.subtitle}
            </p>

            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
                {c.stepTrip}
              </p>
              <div className="flex flex-wrap gap-2">
                {REVIEW_TRIPS.map((trip) => {
                  const active = trip.id === tripId;
                  return (
                    <button
                      key={trip.id}
                      type="button"
                      onClick={() => handleSelectTrip(trip.id)}
                      className={`rounded-full border px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                        active
                          ? 'border-[#D4956E] bg-[#D4956E] text-[#120D0B]'
                          : 'border-[#D4956E]/25 bg-[#120D0B]/70 text-[#FAF5EE]/90 hover:border-[#D4956E]/60'
                      }`}
                    >
                      {trip.label[lang]}
                    </button>
                  );
                })}
              </div>
              {tripId === 'custom' && (
                <input
                  type="text"
                  value={customTrip}
                  onChange={(e) => setCustomTrip(e.target.value)}
                  placeholder="Where did you travel? (e.g. Shirdi, Vizag, Goa)"
                  className="mt-3 w-full rounded-xl border border-[#D4956E]/30 bg-[#120D0B] px-3.5 py-2.5 text-sm text-[#FAF5EE] placeholder-[#E7DACB]/45 focus:border-[#D4956E] focus:outline-none"
                />
              )}
            </div>

            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
                {c.stepVehicle}
              </p>
              <div className="flex flex-wrap gap-2">
                {REVIEW_VEHICLES.map((vehicle) => {
                  const active = vehicle.id === vehicleId;
                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      onClick={() => handleSelectVehicle(vehicle.id)}
                      className={`rounded-full border px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                        active
                          ? 'border-[#D4956E] bg-[#D4956E] text-[#120D0B]'
                          : 'border-[#D4956E]/25 bg-[#120D0B]/70 text-[#FAF5EE]/90 hover:border-[#D4956E]/60'
                      }`}
                    >
                      {vehicle.label[lang]}
                    </button>
                  );
                })}
              </div>
              {vehicleId === 'other' && (
                <input
                  type="text"
                  value={customVehicle}
                  onChange={(e) => setCustomVehicle(e.target.value)}
                  placeholder="Which vehicle? (e.g. Dzire, Crysta, Tempo)"
                  className="mt-3 w-full rounded-xl border border-[#D4956E]/30 bg-[#120D0B] px-3.5 py-2.5 text-sm text-[#FAF5EE] placeholder-[#E7DACB]/45 focus:border-[#D4956E] focus:outline-none"
                />
              )}
            </div>
          </div>

          {/* Right column: Preview note + single CTA + Desk WhatsApp share */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#D4956E]/25 bg-[#1B130F] p-6 shadow-2xl">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
                  {c.previewLabel}
                </span>
                <button
                  type="button"
                  onClick={handleCopyOnly}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4956E]/35 px-2.5 py-1 text-[11px] font-medium text-[#FAF5EE] transition hover:border-[#D4956E]"
                >
                  {copiedState === 'copy' ? (
                    <>
                      <Check className="h-3 w-3 text-[#D4956E]" />
                      {c.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#D4956E]" />
                      {c.copyOnly}
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-2xl border border-[#D4956E]/20 bg-[#120D0B]/80 p-4">
                <p className="text-sm leading-relaxed text-[#FAF5EE]">{suggestion}</p>
              </div>
              <p className="mt-2.5 text-[11px] text-[#E7DACB]/60">{c.previewHint}</p>

              <button
                type="button"
                onClick={handleCopyAndOpen}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4956E] px-6 py-3.5 text-sm font-semibold text-[#120D0B] transition hover:bg-[#E2A57E]"
              >
                {copiedState === 'open' ? (
                  <>
                    <Check className="h-4 w-4" />
                    {c.copiedAndOpening}
                  </>
                ) : (
                  <>
                    <ExternalLink className="h-4 w-4" />
                    {c.copyAndOpen}
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-[#D4956E]/20 bg-[#1B130F]/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
                {c.ownerTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#E7DACB]/75">{c.ownerHint}</p>
              <a
                href={waShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/45 bg-[#25D366]/10 px-4 py-2.5 text-xs font-semibold text-[#FAF5EE] transition hover:bg-[#25D366]/20"
              >
                <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                {c.whatsappBtn}
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

