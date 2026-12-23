import { useEffect, useState } from 'react';
import { ArrowUpRight, Car, HeartHandshake, Mail, MapPin, Phone, ShieldCheck, Star, Users } from 'lucide-react';
import { ROUTE_GUIDES, SITE_URL } from '../data/routes';
import {
  EMAIL_DISPLAY,
  EMAIL_LINK,
  MAPS_COORDS_URL,
  MAPS_EMBED_URL,
  matchesCategory,
  PHONE_DISPLAY,
  PHONE_LINK,
  waUrl,
} from '../data/siteData';
import { COPY, type Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';
import { WhatsAppGlyph } from './Icons';
import { QuickQuoteForm } from './QuickQuoteForm';
import { SiteFooter } from './SiteFooter';

export type StaticPageSlug = '/about' | '/services' | '/gallery' | '/contact' | '/book';

export interface StaticGalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  extraCategories?: string[];
  categoryLabel: string;
}

interface StaticInfoPageProps {
  slug: StaticPageSlug;
  lang: Lang;
  onNavigate: (path: string) => void;
  galleryItems: StaticGalleryItem[];
  onOpenLightbox: (items: StaticGalleryItem[], index: number) => void;
}

const ABOUT_ICONS = [ShieldCheck, Star, MapPin];
const SERVICE_ICONS = [Users, Car, HeartHandshake];

export function StaticInfoPage({
  slug,
  lang,
  onNavigate,
  galleryItems,
  onOpenLightbox,
}: StaticInfoPageProps) {
  const t = COPY[lang];
  const copy = UI_COPY[lang];
  const info = copy.pages[slug];
  const seo = copy.seo.pages[slug];
  const [galleryFilter, setGalleryFilter] = useState('All');

  useEffect(() => {
    const canonical = `${SITE_URL}${slug}`;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', seo.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', seo.desc);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', copy.seo.ogLocale);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', seo.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', seo.desc);
  }, [slug, seo.title, seo.desc, copy.seo.ogLocale]);

  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  const galleryCategories = ['All', ...new Set(galleryItems.map((i) => i.category))];
  const filteredGallery =
    galleryFilter === 'All'
      ? galleryItems
      : galleryItems.filter((i) => matchesCategory(i, galleryFilter));

  return (
    <div className="min-h-screen bg-[#120D0B] pt-16 text-[#FAF3EC] sm:pt-[68px]">
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
          {info.eyebrow}
        </p>
        <h1 className="font-display mt-3 text-4xl leading-[1.08] font-medium text-[#FAF3EC] sm:text-5xl">
          {info.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D6C9BE] sm:text-base">
          {info.subtitle}
        </p>

        {/* Consistent Call + WhatsApp Action Bar across every sub-page */}
        {slug !== '/book' && slug !== '/contact' && (
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', `page_${slug.slice(1)}_hero`)}
              className="inline-flex items-center gap-2 rounded-full bg-[#E28F6E] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{t.callNow}</span>
            </a>
            <a
              href={waUrl(t.waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', `page_${slug.slice(1)}_hero`)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#25D366]/60"
            >
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
              <span>{t.whatsappQuote}</span>
            </a>
          </div>
        )}

        {slug === '/about' && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.pages.aboutCards.map((card, i) => {
              const Icon = ABOUT_ICONS[i];
              return (
                <div
                  key={card.title}
                  className="rounded-3xl border border-white/10 bg-[#19120F] p-6"
                >
                  <Icon className="h-6 w-6 text-[#E28F6E]" aria-hidden="true" />
                  <h2 className="mt-4 font-serif text-xl text-[#FAF3EC]">{card.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6978C]">{card.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        {slug === '/services' && (
          <>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {copy.pages.serviceCards.map((svc, i) => {
                const Icon = SERVICE_ICONS[i];
                return (
                  <div
                    key={svc.title}
                    className="rounded-3xl border border-[#E28F6E]/20 bg-[#19120F] p-6"
                  >
                    <Icon className="h-6 w-6 text-[#E28F6E]" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-xl text-[#FAF3EC]">{svc.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6978C]">{svc.desc}</p>
                  </div>
                );
              })}
            </div>

            <h2 className="mt-14 font-serif text-2xl text-[#FAF3EC] sm:text-3xl">
              {copy.pages.routeSectionTitle}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {ROUTE_GUIDES.map((route) => (
                <a
                  key={route.slug}
                  href={`/${route.slug}`}
                  onClick={go(`/${route.slug}`)}
                  className="group rounded-3xl border border-white/10 bg-[#19120F] p-6 transition hover:border-[#E28F6E]/50"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#E28F6E] uppercase">
                    <span>{route.distance[lang]}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-[#FAF3EC]">
                    {route.navLabel[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6978C]">
                    {route.summary[lang]}
                  </p>
                </a>
              ))}
            </div>
          </>
        )}

        {slug === '/gallery' && (
          <>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {galleryCategories.map((cat) => {
                const active = galleryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGalleryFilter(cat)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                      active
                        ? 'bg-[#E28F6E] text-[#120D0B]'
                        : 'border border-white/15 bg-white/[0.03] text-[#D6C9BE] hover:border-[#E28F6E]/45 hover:text-white'
                    }`}
                  >
                    {t.categories[cat] ?? cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(filteredGallery, idx)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#19120F] text-left transition hover:border-[#E28F6E]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E]"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="p-3.5">
                    <div className="text-[10px] font-semibold tracking-[0.16em] text-[#E28F6E] uppercase">
                      {item.categoryLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#FAF3EC]">
                      {item.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {slug === '/contact' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr]">
            <div className="space-y-4 rounded-3xl border border-white/10 bg-[#19120F] p-6">
              <h2 className="font-serif text-2xl text-[#FAF3EC]">
                {copy.pages.directContact}
              </h2>
              <p className="text-sm text-[#A6978C]">
                {copy.footer.address} · {copy.footer.hours}
              </p>
              <div className="space-y-3 pt-2 text-sm">
                <a
                  href={PHONE_LINK}
                  onClick={() => trackEvent('call_click', 'contact_card')}
                  className="flex items-center gap-3 text-[#F4C9B6] hover:underline"
                >
                  <Phone className="h-4 w-4 text-[#E28F6E]" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={EMAIL_LINK}
                  className="flex items-center gap-3 text-[#D6C9BE] hover:text-[#E28F6E] hover:underline"
                >
                  <Mail className="h-4 w-4 text-[#E28F6E]" aria-hidden="true" />
                  {EMAIL_DISPLAY}
                </a>
                <a
                  href={waUrl(t.waMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'contact_card')}
                  className="flex items-center gap-3 text-[#D6C9BE] hover:text-[#25D366]"
                >
                  <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                  {t.whatsappQuote}
                </a>
                <a
                  href={MAPS_COORDS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#D6C9BE] hover:text-[#E28F6E]"
                >
                  <MapPin className="h-4 w-4 text-[#E28F6E]" aria-hidden="true" />
                  {copy.pages.viewOnMaps}
                </a>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 pt-1">
                <iframe
                  title={copy.aria.mapIframeTitle}
                  src={MAPS_EMBED_URL}
                  className="h-60 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <QuickQuoteForm lang={lang} />
          </div>
        )}

        {slug === '/book' && (
          <div className="mt-10 max-w-3xl">
            <QuickQuoteForm lang={lang} />
          </div>
        )}
      </main>

      <SiteFooter onNavigate={onNavigate} lang={lang} />
    </div>
  );
}
