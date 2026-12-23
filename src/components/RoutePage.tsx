import { useEffect } from 'react';
import { ArrowRight, Check, Clock, MapPin, Phone, Route } from 'lucide-react';
import { PHONE_LINK, waUrl } from '../data/siteData';
import { ROUTE_GUIDES, SITE_URL, type RouteGuide } from '../data/routes';
import { COPY, type Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';
import { WhatsAppGlyph } from './Icons';
import { SiteFooter } from './SiteFooter';

interface RoutePageProps {
  route: RouteGuide;
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function RoutePage({ route, lang, onNavigate }: RoutePageProps) {
  const t = COPY[lang];
  const ui = UI_COPY[lang];

  useEffect(() => {
    const canonical = `${SITE_URL}/${route.slug}`;
    const title = route.seoTitle[lang];
    const desc = route.seoDescription[lang];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', ui.seo.ogLocale);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', desc);
  }, [route, lang, ui.seo.ogLocale]);

  const otherRoutes = ROUTE_GUIDES.filter((r) => r.slug !== route.slug);

  return (
    <main className="min-h-screen bg-[#0B0A08] pt-16 text-[#F6F2EB] antialiased sm:pt-[68px]">
      {/* Route Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF6A]/15">
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/7] lg:max-h-[480px]">
          <img
            src={route.image}
            alt={route.title[lang]}
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-5 pb-14 sm:-mt-28 sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#0B0A08]/88 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F3DFB3] uppercase">
            <Route className="h-3.5 w-3.5 text-[#D4AF6A]" />
            <span>{route.eyebrow[lang]}</span>
          </div>

          <h1 className="font-display mt-4 text-3xl leading-[1.08] font-medium text-white sm:text-5xl">
            {route.title[lang]}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#CFC7BA] sm:text-base">
            {route.summary[lang]}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-[#E5DDD0]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF6A]" />
              {route.distance[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2">
              <Clock className="h-3.5 w-3.5 text-[#D4AF6A]" />
              {route.duration[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2">
              {route.vehicles[lang]}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', `route_${route.slug}_hero`)}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988]"
            >
              <Phone className="h-4 w-4" />
              <span>{t.callNow}</span>
            </a>
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/60 bg-[#D4AF6A]/15 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F3DFB3] uppercase transition hover:bg-[#D4AF6A]/25"
            >
              <span>{ui.nav.bookNow}</span>
            </a>
            <a
              href={waUrl(route.waText[lang])}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', `route_${route.slug}_hero`)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#25D366]/60"
            >
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
              <span>{t.whatsappQuote}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Stops & Inclusions (Warm Silk Contrast Band) */}
      <section className="bg-[#F4EFE6] py-16 text-[#181512] sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 sm:px-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#181512]/10 bg-white p-7 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#181512] sm:text-3xl">
              {route.stopsTitle[lang]}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#4A433B]">
              {route.stops[lang].map((stop, i) => (
                <li key={stop} className="flex items-start gap-3">
                  <span className="tabular-nums mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#181512] text-[10px] font-bold text-[#F3DFB3]">
                    {i + 1}
                  </span>
                  <span>{stop}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#181512]/10 bg-white p-7 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#181512] sm:text-3xl">
              {ui.routePage.whatsIncluded}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#4A433B]">
              {route.included[lang].map((inc) => (
                <li key={inc} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6] text-[#7A591F]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cross-Link Other Route Pages */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="text-[11px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
          {ui.routePage.otherRoutes}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {otherRoutes.map((other) => (
            <a
              key={other.slug}
              href={`/${other.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/${other.slug}`);
              }}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#12100D] text-left transition hover:border-[#D4AF6A]/60"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={other.image}
                  alt={other.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="text-sm font-semibold text-white">{other.navLabel[lang]}</div>
                <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#D4AF6A]">
                  <span>{t.explore}</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} lang={lang} />
    </main>
  );
}
