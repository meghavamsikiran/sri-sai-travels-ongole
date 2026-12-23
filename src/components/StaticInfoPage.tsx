import { useEffect, useState } from 'react';
import { ArrowUpRight, Car, HeartHandshake, Mail, MapPin, Phone, ShieldCheck, Star, Users } from 'lucide-react';
import { ROUTE_GUIDES, SITE_URL } from '../data/routes';
import {
  EMAIL_DISPLAY,
  EMAIL_LINK,
  MAPS_COORDS_URL,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_LINK,
  waUrl,
} from '../data/siteData';
import {
  getGallerySection,
  SECTION_GALLERIES,
  type GallerySectionKey,
} from '../data/sectionGallery';
import { COPY, type Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';
import { WhatsAppGlyph } from './Icons';
import { QuickQuoteForm } from './QuickQuoteForm';
import { SiteFooter } from './SiteFooter';

export type StaticPageSlug = '/about' | '/services' | '/gallery' | '/contact' | '/book';

interface StaticInfoPageProps {
  slug: StaticPageSlug;
  lang: Lang;
  onNavigate: (path: string) => void;
  onOpenSectionLightbox: (sectionKey: GallerySectionKey, index: number) => void;
}

const ABOUT_ICONS = [ShieldCheck, Star, MapPin];
const SERVICE_ICONS = [Users, Car, HeartHandshake];

export function StaticInfoPage({
  slug,
  lang,
  onNavigate,
  onOpenSectionLightbox,
}: StaticInfoPageProps) {
  const t = COPY[lang];
  const copy = UI_COPY[lang];
  const info = copy.pages[slug];
  const seo = copy.seo.pages[slug];
  const [gallerySection, setGallerySection] = useState<GallerySectionKey>('srisailam');
  const [galleryVisibleCount, setGalleryVisibleCount] = useState(12);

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

  const activeSectionMeta = getGallerySection(gallerySection);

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
            <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {SECTION_GALLERIES.map((sec) => {
                const active = gallerySection === sec.key;
                const count = getGallerySection(sec.key).photos.length;
                return (
                  <button
                    key={sec.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setGallerySection(sec.key);
                      setGalleryVisibleCount(12);
                    }}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition ${
                      active
                        ? 'bg-[#E28F6E] text-[#120D0B]'
                        : 'border border-white/15 bg-white/[0.03] text-[#D6C9BE] hover:border-[#E28F6E]/45 hover:text-white'
                    }`}
                  >
                    <span>{sec.label[lang]}</span>
                    <span
                      className={`tabular-nums text-[9.5px] ${
                        active ? 'text-[#120D0B]/75' : 'text-[#A6978C]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeSectionMeta.photos.slice(0, galleryVisibleCount).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenSectionLightbox(gallerySection, idx)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#19120F] text-left transition hover:border-[#E28F6E]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E]"
                >
                  <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#0E0A08]">
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="text-[10px] font-semibold tracking-[0.16em] text-[#E28F6E] uppercase">
                      {activeSectionMeta.label[lang]}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#FAF3EC]">
                      {item.title[lang]}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <span className="tabular-nums text-[11px] font-medium tracking-[0.16em] text-[#A6978C] uppercase">
                {t.album.showing(
                  Math.min(galleryVisibleCount, activeSectionMeta.photos.length),
                  activeSectionMeta.photos.length
                )}
              </span>
              {activeSectionMeta.photos.length > 12 && (
                <button
                  type="button"
                  onClick={() =>
                    setGalleryVisibleCount((c) =>
                      c < activeSectionMeta.photos.length ? c + 12 : 12
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E28F6E]/55 bg-[#E28F6E]/10 px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4C9B6] uppercase transition hover:bg-[#E28F6E] hover:text-[#120D0B]"
                >
                  {galleryVisibleCount < activeSectionMeta.photos.length
                    ? t.album.loadMore
                    : t.album.showLess}
                </button>
              )}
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
