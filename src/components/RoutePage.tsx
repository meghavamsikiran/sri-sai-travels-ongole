import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock, MapPin, Phone, Route } from 'lucide-react';
import { PHONE_LINK, waUrl } from '../data/siteData';
import { ROUTE_GUIDES, SITE_URL, type RouteGuide } from '../data/routes';
import { COPY, LANG_OPTIONS, type Lang } from '../data/translations';
import { trackEvent } from '../utils/track';
import { WhatsAppGlyph } from './Icons';

interface RoutePageProps {
  route: RouteGuide;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (path: string) => void;
}

export function RoutePage({ route, lang, onChangeLang, onNavigate }: RoutePageProps) {
  const t = COPY[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const canonical = `${SITE_URL}/${route.slug}`;
    document.title = route.seoTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', route.seoDescription);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', canonical);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', route.seoTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', route.seoDescription);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute('content', canonical);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', route.seoTitle);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', route.seoDescription);
  }, [route]);

  const otherRoutes = ROUTE_GUIDES.filter((r) => r.slug !== route.slug);

  return (
    <div className="min-h-screen bg-[#0B0A08] text-[#F6F2EB] antialiased">
      {/* Sticky Minimal Header */}
      <header className="glass-nav sticky top-0 z-50 border-b border-white/[0.08] px-4 py-3 sm:px-8 lg:px-12">
        <div className="flex w-full items-center justify-between gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            aria-label="Back to home"
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] uppercase transition hover:text-[#F3DFB3]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{t.brandName}</span>
            <span className="sm:hidden">
              {lang === 'te' ? 'హోమ్' : lang === 'hi' ? 'होम' : 'Home'}
            </span>
          </a>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5"
              role="group"
              aria-label="Choose language"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  aria-label={opt.label}
                  onClick={() => onChangeLang(opt.code)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                    lang === opt.code
                      ? 'bg-[#D4AF6A] text-[#0B0A08]'
                      : 'text-[#CFC7BA] hover:text-white'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <a
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', `route_${route.slug}_nav`)}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D4AF6A] px-4 py-2 text-[10px] font-bold tracking-[0.12em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988] sm:px-5 sm:text-[11px]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{t.callNow}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Route Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF6A]/15">
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/7] lg:max-h-[460px]">
          <img
            src={route.image}
            alt={route.title[lang]}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/45 to-transparent" />
        </div>

        <div className="mx-auto max-w-5xl px-5 pb-14 -mt-20 relative z-10 sm:px-8 sm:-mt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#0B0A08]/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F3DFB3] uppercase">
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
              {route.distance}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2">
              <Clock className="h-3.5 w-3.5 text-[#D4AF6A]" />
              {route.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2">
              {route.vehicles}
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
              <span>Book Now</span>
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
              {lang === 'te' ? 'మా సేవలో ఉండేవి' : lang === 'hi' ? 'सेवा में शामिल' : 'What’s Included'}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#4A433B]">
              {route.included[lang].map((inc) => (
                <li key={inc} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6] text-[#8E692A]">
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
          {lang === 'te' ? 'ఇతర ప్రసిద్ధ మార్గాలు' : lang === 'hi' ? 'अन्य प्रमुख रूट्स' : 'Explore Other Route Guides'}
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

      {/* Minimal Footer with Readable Phone */}
      <footer className="border-t border-white/[0.08] px-5 py-10 text-center text-xs text-[#9E9589]">
        <div>{t.footer.location}</div>
        <div className="mt-1.5 text-[#D4AF6A]">
          <a
            href={PHONE_LINK}
            onClick={() => trackEvent('call_click', `route_${route.slug}_footer`)}
            className="font-semibold hover:underline"
          >
            +91 94925 49639
          </a>
        </div>
      </footer>
    </div>
  );
}

