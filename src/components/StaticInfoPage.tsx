import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Car, HeartHandshake, MapPin, Phone, ShieldCheck, Star, Users } from 'lucide-react';
import { ROUTE_GUIDES } from '../data/routes';
import { LANG_OPTIONS, type Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { QuickQuoteForm } from './QuickQuoteForm';
import { SiteFooter } from './SiteFooter';

export type StaticPageSlug = '/about' | '/services' | '/gallery' | '/contact' | '/book';

interface StaticInfoPageProps {
  slug: StaticPageSlug;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onBack: () => void;
  onNavigate: (path: string) => void;
  galleryItems: { src: string; title: string; category: string }[];
  onOpenLightbox: (index: number) => void;
}

const SEO_META: Record<StaticPageSlug, { title: string; desc: string }> = {
  '/about': {
    title: 'About Sri Sai Travels Ongole | 30+ Years Experience',
    desc: 'Three decades of calm, punctual pilgrimage and family travel from Ongole across Andhra Pradesh, Telangana, Tamil Nadu & All-India. Direct owner desk: 094925 49639.',
  },
  '/services': {
    title: 'Services | 12+1 Tempo Traveller & AC Cars — Sri Sai Travels Ongole',
    desc: '24/7 chauffeur-driven 12+1 Seater AC Force Tempo Travellers with LED TV and Innova Crysta, Ertiga & Etios cars from Ongole.',
  },
  '/gallery': {
    title: 'Client Trips & Fleet Album | Sri Sai Travels Ongole',
    desc: 'Browse real family trips, pilgrimage tours, and our 12+1 Seater AC Force Tempo Traveller fleet from Ongole.',
  },
  '/contact': {
    title: 'Contact Us | Sri Sai Travels Ongole — 24/7 Direct Booking Desk',
    desc: 'Contact Sri Sai Travels Ongole on +91 94925 49639 or send a WhatsApp quote request for Tempo Travellers and AC cars.',
  },
  '/book': {
    title: 'Book Now | Instant WhatsApp Quote — Sri Sai Travels Ongole',
    desc: 'Select your travel date, destination, vehicle, and guest count for an instant WhatsApp quote from Sri Sai Travels Ongole.',
  },
};

const ABOUT_ICONS = [ShieldCheck, Star, MapPin];
const SERVICE_ICONS = [Users, Car, HeartHandshake];

export function StaticInfoPage({
  slug,
  lang,
  onChangeLang,
  onBack,
  onNavigate,
  galleryItems,
  onOpenLightbox,
}: StaticInfoPageProps) {
  const copy = UI_COPY[lang];
  const info = copy.pages[slug];
  const seo = SEO_META[slug];

  useEffect(() => {
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', seo.desc);
  }, [seo.title, seo.desc]);

  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-[#0B0A08] text-[#F6F2EB]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0A08]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#D4AF6A] uppercase transition hover:text-[#F3DFB3]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{copy.nav.home}</span>
          </button>

          <nav className="hidden items-center gap-5 text-[11px] font-medium tracking-[0.12em] text-[#CFC7BA] uppercase lg:flex">
            {(
              [
                [copy.nav.about, '/about'],
                [copy.nav.services, '/services'],
                [copy.nav.gallery, '/gallery'],
                [copy.nav.contact, '/contact'],
                [copy.nav.bookNow, '/book'],
              ] as [string, string][]
            ).map(([label, path]) => (
              <a
                key={path}
                href={path}
                onClick={go(path)}
                className={`whitespace-nowrap transition hover:text-[#F3DFB3] ${
                  slug === path ? 'text-[#D4AF6A]' : ''
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div
              className="flex items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5"
              role="group"
              aria-label="Choose language"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`cursor-pointer rounded-full px-2 py-1 text-[10px] font-semibold transition sm:px-2.5 ${
                    lang === opt.code
                      ? 'bg-[#D4AF6A] text-[#0B0A08]'
                      : 'text-[#CFC7BA] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <a
              href="tel:+919492549639"
              className="hidden items-center gap-1.5 rounded-full bg-[#D4AF6A] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#0B0A08] uppercase transition hover:bg-[#E5C687] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>094925 49639</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
          {info.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-3xl text-[#F6F2EB] sm:text-5xl">
          {info.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CFC7BA] sm:text-base">
          {info.subtitle}
        </p>

        {slug === '/about' && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.pages.aboutCards.map((card, i) => {
              const Icon = ABOUT_ICONS[i];
              return (
                <div
                  key={card.title}
                  className="rounded-3xl border border-white/10 bg-[#12100D] p-6"
                >
                  <Icon className="h-6 w-6 text-[#D4AF6A]" />
                  <h2 className="mt-4 font-serif text-xl text-[#F6F2EB]">{card.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A69C8E]">{card.desc}</p>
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
                    className="rounded-3xl border border-[#D4AF6A]/20 bg-[#12100D] p-6"
                  >
                    <Icon className="h-6 w-6 text-[#D4AF6A]" />
                    <h2 className="mt-4 font-serif text-xl text-[#F6F2EB]">{svc.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A69C8E]">{svc.desc}</p>
                  </div>
                );
              })}
            </div>

            <h2 className="mt-14 font-serif text-2xl text-[#F6F2EB] sm:text-3xl">
              {copy.pages.routeSectionTitle}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {ROUTE_GUIDES.map((route) => (
                <a
                  key={route.slug}
                  href={`/${route.slug}`}
                  onClick={go(`/${route.slug}`)}
                  className="group rounded-3xl border border-white/10 bg-[#12100D] p-6 transition hover:border-[#D4AF6A]/50"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                    <span>{route.distance}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-[#F6F2EB]">
                    {route.navLabel[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A69C8E]">
                    {route.summary[lang]}
                  </p>
                </a>
              ))}
            </div>
          </>
        )}

        {slug === '/gallery' && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#12100D] text-left"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-3.5">
                  <div className="text-[10px] font-semibold tracking-[0.16em] text-[#D4AF6A] uppercase">
                    {item.category}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[#F6F2EB]">
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {slug === '/contact' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr]">
            <div className="space-y-4 rounded-3xl border border-white/10 bg-[#12100D] p-6">
              <h2 className="font-serif text-2xl text-[#F6F2EB]">
                {copy.pages.directContact}
              </h2>
              <p className="text-sm text-[#A69C8E]">
                {copy.footer.address} · {copy.footer.hours}
              </p>
              <div className="space-y-3 pt-2 text-sm">
                <a
                  href="tel:+919492549639"
                  className="flex items-center gap-3 text-[#F3DFB3] hover:underline"
                >
                  <Phone className="h-4 w-4 text-[#D4AF6A]" />
                  +91 94925 49639
                </a>
                <a
                  href="https://maps.google.com/?q=15.492883,80.047844"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#CFC7BA] hover:text-[#D4AF6A]"
                >
                  <MapPin className="h-4 w-4 text-[#D4AF6A]" />
                  {copy.pages.viewOnMaps}
                </a>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 pt-1">
                <iframe
                  title="Sri Sai Travels Ongole Location"
                  src="https://maps.google.com/maps?q=15.492883,80.047844&z=16&output=embed"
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
