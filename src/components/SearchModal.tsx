import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin, Search, Sparkles, X } from 'lucide-react';
import { POPULAR_PLACES, searchPlaces, type SearchPlace } from '../data/searchPlaces';
import { waUrl } from '../data/siteData';
import type { Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';
import { WhatsAppGlyph } from './Icons';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onSelectPlace: (place: SearchPlace) => void;
}

export function SearchModal({ open, onClose, lang, onSelectPlace }: SearchModalProps) {
  const ui = UI_COPY[lang];
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const trimmed = query.trim();
  const searchResults = useMemo(
    () => (trimmed ? searchPlaces(trimmed, 12) : []),
    [trimmed]
  );

  const displayItems = useMemo(
    () =>
      trimmed
        ? searchResults
        : POPULAR_PLACES.map((place) => ({ place, score: 0, fuzzyOnly: false })),
    [trimmed, searchResults]
  );

  const anyExactHit = trimmed ? searchResults.some((r) => !r.fuzzyOnly) : true;
  const clampedActive =
    displayItems.length > 0 ? Math.min(activeIndex, displayItems.length - 1) : -1;

  // Manage body scroll lock, focus restoration, and Escape handling
  useEffect(() => {
    if (!open) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = [...dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )];
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus?.();
    };
  }, [open, onClose]);

  // Keep keyboard-selected row scrolled into view
  useEffect(() => {
    if (!open || clampedActive < 0) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-search-idx="${clampedActive}"]`
    );
    el?.scrollIntoView({ block: 'nearest' });
  }, [clampedActive, open]);

  const handleChoose = (place: SearchPlace) => {
    trackEvent('search_select', place.id);
    onSelectPlace(place);
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      if (displayItems.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % displayItems.length);
    } else if (e.key === 'ArrowUp') {
      if (displayItems.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + displayItems.length) % displayItems.length);
    } else if (e.key === 'Enter' && clampedActive >= 0 && displayItems[clampedActive]) {
      e.preventDefault();
      handleChoose(displayItems[clampedActive].place);
    }
  };

  const customWaHref = waUrl(ui.search.waQueryTemplate(trimmed));

  return (
    <AnimatePresence>
      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-16 pb-6 sm:px-6 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label={ui.search.dialogLabel}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label={ui.search.closeLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-black/75 backdrop-blur-sm"
          />

          {/* Command Palette Panel */}
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[82svh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E28F6E]/30 bg-[#16100D] text-[#FAF3EC] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
              <Search className="h-5 w-5 shrink-0 text-[#E28F6E]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={ui.search.placeholder}
                aria-label={ui.search.dialogLabel}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                className="w-full min-w-0 bg-transparent text-sm text-[#FAF3EC] placeholder:text-[#A6978C] focus:outline-none sm:text-base [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  aria-label={ui.search.clearLabel}
                  className="shrink-0 cursor-pointer rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#D6C9BE] uppercase transition hover:border-[#E28F6E]/50 hover:text-white"
                >
                  {ui.search.clearLabel}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={ui.search.closeLabel}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#D6C9BE] transition hover:border-[#E28F6E]/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Subtle Helper Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#120D0B]/70 px-4 py-2 text-[10.5px] text-[#A6978C] sm:px-5">
              <span>{ui.search.helperTip}</span>
              {trimmed && searchResults.length > 0 && (
                <span className="inline-flex items-center gap-1 font-medium text-[#F4C9B6]">
                  {!anyExactHit && (
                    <Sparkles className="h-3 w-3 text-[#E28F6E]" aria-hidden="true" />
                  )}
                  <span>
                    {!anyExactHit
                      ? ui.search.closestMatches
                      : ui.search.resultCount(searchResults.length)}
                  </span>
                </span>
              )}
            </div>

            {/* Results List */}
            <div
              ref={listRef}
              className="flex-1 overflow-y-auto overscroll-contain px-2 py-2.5 sm:px-3"
            >
              {!trimmed && (
                <div className="px-2.5 pt-1 pb-2 text-[10px] font-semibold tracking-[0.18em] text-[#E28F6E] uppercase">
                  {ui.search.popularTitle}
                </div>
              )}

              {displayItems.length > 0 ? (
                <div role="listbox" aria-label={ui.search.dialogLabel} className="space-y-1">
                  {displayItems.map(({ place }, idx) => {
                    const isSelected = idx === clampedActive;
                    const badgeText = place.badge?.[lang];
                    const itemWaHref = waUrl(ui.search.waQueryTemplate(place.waName[lang]));

                    return (
                      <div
                        key={place.id}
                        data-search-idx={idx}
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`group flex items-center gap-3 rounded-xl border px-2.5 py-2.5 transition sm:px-3 ${
                          isSelected
                            ? 'border-[#E28F6E]/45 bg-[#E28F6E]/12'
                            : 'border-transparent hover:bg-white/[0.04]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleChoose(place)}
                          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left focus:outline-none"
                        >
                          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#1C1512]">
                            <img
                              src={place.img}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="truncate text-sm font-semibold text-[#FAF3EC]">
                                {place.title[lang]}
                              </span>
                              {badgeText && (
                                <span className="shrink-0 rounded-full border border-[#E28F6E]/40 bg-[#E28F6E]/15 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.06em] text-[#F4C9B6]">
                                  {badgeText}
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 flex items-center gap-1 truncate text-xs text-[#B6A69B]">
                              <MapPin className="h-3 w-3 shrink-0 text-[#E28F6E]/80" aria-hidden="true" />
                              <span className="truncate">{place.subtitle[lang]}</span>
                            </div>
                          </div>
                        </button>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <a
                            href={itemWaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={ui.search.askWhatsappShort(place.title[lang])}
                            onClick={(e) => {
                              e.stopPropagation();
                              trackEvent('whatsapp_click', `search_${place.id}`);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#25D366] transition hover:border-[#25D366]/60 hover:bg-[#25D366]/15"
                          >
                            <WhatsAppGlyph className="h-4 w-4" />
                          </a>
                          <button
                            type="button"
                            aria-label={place.title[lang]}
                            onClick={() => handleChoose(place)}
                            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
                              isSelected
                                ? 'bg-[#E28F6E] text-[#120D0B]'
                                : 'text-[#A6978C] group-hover:text-[#F4C9B6]'
                            }`}
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E28F6E]/30 bg-[#E28F6E]/10 text-[#E28F6E]">
                    <Search className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="font-display mt-4 text-xl font-medium text-[#FAF3EC]">
                    {ui.search.noResultsTitle}
                  </div>
                  <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#B6A69B] sm:text-sm">
                    {ui.search.noResultsDesc(trimmed)}
                  </p>
                  <a
                    href={customWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', 'search_no_results')}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-xs font-bold tracking-[0.08em] text-[#0D1A12] uppercase transition hover:brightness-105"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    <span>{ui.search.askWhatsappCta}</span>
                  </a>
                </div>
              )}
            </div>

            {/* Footer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#120D0B] px-4 py-2.5 text-[11px] text-[#A6978C] sm:px-5">
              <div className="hidden items-center gap-3 sm:flex">
                <span>
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px] text-[#D6C9BE]">
                    ↑↓
                  </kbd>{' '}
                  {ui.search.keyMove}
                </span>
                <span>
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px] text-[#D6C9BE]">
                    ↵
                  </kbd>{' '}
                  {ui.search.keyOpen}
                </span>
                <span>
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px] text-[#D6C9BE]">
                    Esc
                  </kbd>{' '}
                  {ui.search.keyClose}
                </span>
              </div>

              {trimmed && searchResults.length > 0 && (
                <a
                  href={customWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'search_footer_custom')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#F4C9B6] transition hover:text-white"
                >
                  <WhatsAppGlyph className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>{ui.search.askWhatsappCustom(trimmed)}</span>
                </a>
              )}
              {!trimmed && (
                <span className="text-[10.5px] text-[#A6978C]">
                  {ui.search.shortcutHint}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
