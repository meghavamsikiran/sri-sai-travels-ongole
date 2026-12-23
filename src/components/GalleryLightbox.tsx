import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MapPin, Phone, X } from 'lucide-react';
import { PHONE_LINK, mapsDeviceInfo, waUrl } from '../data/siteData';
import { COPY, type Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';
import { DirectionsGlyph, WhatsAppGlyph } from './Icons';

export interface AlbumPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: string;
  extraCategories?: string[];
  categoryLabel?: string;
  highlights?: string[];
  mapsRouteUrl?: string;
}

interface GalleryLightboxProps {
  photos: AlbumPhoto[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
  lang: Lang;
}

/**
 * Accessible Lightroom-style fullscreen album lightbox:
 * role="dialog", aria-modal="true", keyboard navigation, focus trap,
 * focus restoration on close, touch swipe, and auto-scrolling thumbnail filmstrip.
 */
export function GalleryLightbox({
  photos,
  activeIndex,
  onChangeIndex,
  lang,
}: GalleryLightboxProps) {
  const t = COPY[lang];
  const aria = UI_COPY[lang].aria;
  const thumbRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null || photos.length === 0) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) {
      onChangeIndex((activeIndex + 1) % photos.length);
    } else {
      onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    }
  };

  // Capture triggering element & focus close button on open; restore on close
  useEffect(() => {
    if (activeIndex === null) {
      if (prevFocusRef.current) {
        prevFocusRef.current.focus?.();
        prevFocusRef.current = null;
      }
      return;
    }
    if (!prevFocusRef.current && document.activeElement instanceof HTMLElement) {
      prevFocusRef.current = document.activeElement;
    }
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(focusTimer);
  }, [activeIndex !== null]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (activeIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onChangeIndex(null);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (photos.length === 0) return;
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, photos.length, onChangeIndex]);

  useEffect(() => {
    if (activeIndex !== null) {
      thumbRef.current?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeIndex]);

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChangeIndex(null)}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0A0706]/95 p-3 backdrop-blur-lg sm:p-5"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between py-1.5 sm:py-2"
          >
            <div className="flex items-center gap-3">
              <span className="tabular-nums rounded-full border border-[#E28F6E]/40 bg-[#E28F6E]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#F4C9B6]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => onChangeIndex(null)}
              aria-label={aria.closeGallery}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#E28F6E] hover:text-[#E28F6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center Main Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col gap-4 overflow-y-auto overscroll-contain py-2 md:grid md:grid-cols-12 md:items-center md:gap-6 md:py-3"
          >
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex aspect-[4/3] w-full shrink-0 touch-pan-y items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B0807] md:col-span-8 md:max-h-[68svh]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>

              {/* Arrows */}
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label={aria.prevPhoto}
                    className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur transition hover:border-[#E28F6E] hover:text-[#E28F6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] sm:left-3 sm:h-10 sm:w-10"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                    aria-label={aria.nextPhoto}
                    className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur transition hover:border-[#E28F6E] hover:text-[#E28F6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] sm:right-3 sm:h-10 sm:w-10"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="flex shrink-0 flex-col justify-center rounded-2xl border border-white/10 bg-[#19120F] p-4 sm:p-6 md:col-span-4">
              <div className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
                {current.categoryLabel ?? current.category}
              </div>
              <h3 className="font-display mt-1.5 text-2xl font-medium leading-tight text-white sm:mt-2 sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-2 inline-flex items-start gap-1.5 text-xs text-[#B9A99E]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E28F6E]" />
                <span>{current.subtitle}</span>
              </p>

              {current.highlights && current.highlights.length > 0 && (
                <div className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                  {current.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-[#ECE1D8]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#E28F6E]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={PHONE_LINK}
                  onClick={() => trackEvent('call_click', 'lightbox')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E28F6E] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{t.callNow}</span>
                </a>
                <a
                  href={waUrl(t.waMessages.photo(current.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'lightbox')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#25D366]/60"
                >
                  <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                  <span>{t.whatsappQuote}</span>
                </a>
                {current.mapsRouteUrl && (() => {
                  const info = mapsDeviceInfo(current.mapsRouteUrl);
                  return (
                    <>
                      <a
                        href={info.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={aria.openDirectionsFor(current.title)}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E28F6E]/40 bg-[#E28F6E]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F4C9B6] uppercase transition hover:border-[#E28F6E] hover:bg-[#E28F6E]/20"
                      >
                        <DirectionsGlyph className="h-4 w-4" />
                        <span>{aria.routeDirections}</span>
                      </a>
                      {info.trimmed && (
                        <p className="text-center text-[10px] leading-snug text-[#A6978C]">
                          {aria.mapsMobileNote}
                        </p>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Scrollable Thumbnail Filmstrip */}
          {photos.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-6xl shrink-0 pt-2 pb-safe"
            >
              <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto px-1 py-1">
                {photos.map((photo, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={photo.id}
                      ref={isActive ? thumbRef : undefined}
                      type="button"
                      onClick={() => onChangeIndex(i)}
                      aria-label={aria.viewPhoto(i + 1, photo.title)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] ${
                        isActive
                          ? 'scale-105 border-[#E28F6E] opacity-100 shadow-[0_0_16px_rgba(226,143,110,0.45)]'
                          : 'border-transparent opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
