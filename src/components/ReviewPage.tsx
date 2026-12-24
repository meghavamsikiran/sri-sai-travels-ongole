import { useState } from 'react';
import { Check, Copy, ExternalLink, RefreshCw, Star } from 'lucide-react';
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
    <main className="min-h-[82vh] bg-[#120D0B] px-4 pb-24 pt-28 text-[#FAF5EE] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mb-8 inline-flex items-center text-xs font-medium uppercase tracking-[0.18em] text-[#D4956E] transition hover:text-[#E5B08B]"
        >
          {c.backHome}
        </button>

        <div className="rounded-3xl border border-[#D4956E]/25 bg-[#1B130F] p-6 shadow-2xl sm:p-9">
          <div className="mb-3 flex items-center gap-1.5 text-[#D4956E]">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-4 w-4 fill-[#D4956E] text-[#D4956E]" />
            ))}
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4956E]">
            {c.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#FAF5EE] sm:text-4xl">
            {c.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#E7DACB]/80 sm:text-base">
            {c.subtitle}
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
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

          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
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

          <div className="mt-7 rounded-2xl border border-[#D4956E]/25 bg-[#120D0B]/80 p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
                {c.previewLabel}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSeed((prev) => randomReviewSeed(prev))}
                  aria-label="New suggestion"
                  className="inline-flex items-center gap-1 rounded-full border border-[#D4956E]/30 px-2.5 py-1 text-[11px] font-medium text-[#E7DACB] transition hover:border-[#D4956E] hover:text-[#FAF5EE]"
                >
                  <RefreshCw className="h-3 w-3 text-[#D4956E]" />
                  New
                </button>
                <button
                  type="button"
                  onClick={handleCopyOnly}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D4956E]/35 px-2.5 py-1 text-[11px] font-medium text-[#FAF5EE] transition hover:border-[#D4956E]"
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
            </div>
            <p className="text-sm leading-relaxed text-[#FAF5EE]">{suggestion}</p>
            <p className="mt-2 text-[11px] text-[#E7DACB]/60">{c.previewHint}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleCopyAndOpen}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4956E] px-6 py-3.5 text-sm font-semibold text-[#120D0B] transition hover:bg-[#E2A57E]"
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
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#D4956E]/35 px-5 py-3.5 text-xs font-medium text-[#FAF5EE]/90 transition hover:border-[#D4956E] hover:text-[#FAF5EE]"
            >
              {c.directLink}
            </a>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#D4956E]/20 bg-[#1B130F]/70 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4956E]">
            {c.ownerTitle}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#E7DACB]/75">{c.ownerHint}</p>
          <a
            href={waShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#25D366]/45 bg-[#25D366]/10 px-4 py-2.5 text-xs font-semibold text-[#FAF5EE] transition hover:bg-[#25D366]/20"
          >
            <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
            {c.whatsappBtn}
          </a>
        </div>
      </div>
    </main>
  );
}

