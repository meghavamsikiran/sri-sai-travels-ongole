import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Images,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  FLEET_OPTIONS,
  GOOGLE_REVIEW_URL,
  JOURNEYS,
  PHONE_LINK,
  type Journey,
  type TripCategory,
  waUrl,
} from './data/siteData';
import { ALL_ALBUM_PHOTOS, ALBUM_FILTERS } from './data/tripAlbum';
import { COPY, LANG_OPTIONS, type Lang } from './data/translations';
import { GOOGLE_LIVE_COPY, MOMENT_TRANSLATIONS, TRUST_CARDS } from './data/tripExtras';
import { ROUTE_GUIDES } from './data/routes';
import { trackEvent } from './utils/track';
import { GoogleGlyph, WhatsAppGlyph } from './components/Icons';
import { Preloader } from './components/Preloader';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ScrollHighway } from './components/ScrollHighway';
import { GalleryLightbox } from './components/GalleryLightbox';
import { LocalSeoFaq } from './components/LocalSeoFaq';
import { RoutePage } from './components/RoutePage';
import { StaticInfoPage, type StaticPageSlug } from './components/StaticInfoPage';

const HOME_TITLE =
  'Sri Sai Travels Ongole | Tempo Travels & Car Rentals — Srisailam, Tirupati & All-India';
const HOME_DESC =
  'Sri Sai Travels Ongole — 30+ years trusted Tempo Travels & Car Rentals in Ongole. 12+1 Seater AC Force Tempo Travellers with LED TV and Innova/Ertiga/Etios cars for Srisailam, Mahanandi, Yaganti, Tirupati, Vijayawada, Hyderabad, airport transfers, weddings & All-India tours. Open 24/7. Call 094925 49639.';
const SITE_ORIGIN = 'https://srisaitravelsongole.com';

const CURRENT_YEAR = new Date().getFullYear();
const INTRO_SEEN_KEY = 'sst_intro_seen';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('sst_lang');
      if (saved === 'en' || saved === 'te' || saved === 'hi') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('sst_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Play intro animation once per browser session (instant 0ms load on repeat visits!)
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/'
  );

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname.replace(/\/+$/, '') || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (nextPath: string) => {
    const clean = nextPath.replace(/\/+$/, '') || '/';
    setMobileMenuOpen(false);
    setLightboxIdx(null);
    window.history.pushState({}, '', clean);
    setPathname(clean);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    if (pathname === '/') {
      document.title = HOME_TITLE;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', HOME_DESC);
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute('href', `${SITE_ORIGIN}/`);
      document
        .querySelector('meta[property="og:title"]')
        ?.setAttribute('content', HOME_TITLE);
      document
        .querySelector('meta[property="og:description"]')
        ?.setAttribute('content', HOME_DESC);
      document
        .querySelector('meta[property="og:url"]')
        ?.setAttribute('content', `${SITE_ORIGIN}/`);
      document
        .querySelector('meta[name="twitter:title"]')
        ?.setAttribute('content', HOME_TITLE);
      document
        .querySelector('meta[name="twitter:description"]')
        ?.setAttribute('content', HOME_DESC);
    }
  }, [pathname]);

  const activeRoute = ROUTE_GUIDES.find((r) => `/${r.slug}` === pathname) ?? null;

  const [preloading, setPreloading] = useState(() => {
    try {
      // Skip splash intro when landing directly on an SEO route page
      if (window.location.pathname.replace(/\/+$/, '') !== '' && window.location.pathname !== '/') {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
        return false;
      }
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const markIntroDone = () => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setPreloading(false);
  };
  const [scrolled, setScrolled] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [hideDockForAtlas, setHideDockForAtlas] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<TripCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [activeFleetId, setActiveFleetId] = useState(FLEET_OPTIONS[0].id);
  const [albumFilter, setAlbumFilter] = useState('All');
  const [albumVisibleCount, setAlbumVisibleCount] = useState(6);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const heroRef = useRef<HTMLElement>(null);

  // Page scroll progress hairline (single clean useScroll listener)
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      setShowMobileDock(window.scrollY > 380);
      const atlasEl = document.getElementById('route-atlas');
      if (atlasEl) {
        const r = atlasEl.getBoundingClientRect();
        // Hide bottom floating dock while the Route Atlas occupies the viewport bottom
        setHideDockForAtlas(r.top < window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.85);
      } else {
        setHideDockForAtlas(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const filteredJourneys =
    activeCat === 'All'
      ? JOURNEYS
      : JOURNEYS.filter((j) => j.category === activeCat);

  const visibleJourneys = showAll
    ? filteredJourneys
    : filteredJourneys.slice(0, activeCat === 'All' ? 5 : 6);

  const activeFleet =
    FLEET_OPTIONS.find((f) => f.id === activeFleetId) ?? FLEET_OPTIONS[0];

  const localizedAlbumPhotos = ALL_ALBUM_PHOTOS.map((photo) => {
    if (photo.id.startsWith('journey-')) {
      const jId = Number(photo.id.replace('journey-', ''));
      const jt = t.journeys[jId];
      if (jt) {
        return {
          ...photo,
          title: jt.title,
          subtitle: `${jt.route} · ${jt.duration}`,
          highlights: jt.highlights ?? photo.highlights,
          categoryLabel: t.categories[photo.category] ?? photo.category,
        };
      }
    }
    const mt = MOMENT_TRANSLATIONS[lang]?.[photo.id];
    if (mt) {
      return {
        ...photo,
        title: mt.title,
        subtitle: mt.subtitle,
        highlights: mt.highlights,
        categoryLabel: t.categories[photo.category] ?? photo.category,
      };
    }
    return {
      ...photo,
      categoryLabel: t.categories[photo.category] ?? photo.category,
    };
  });

  const filteredAlbum =
    albumFilter === 'All'
      ? localizedAlbumPhotos
      : localizedAlbumPhotos.filter((p) => p.category === albumFilter);

  const visibleAlbum = filteredAlbum.slice(0, albumVisibleCount);

  const openJourney = (journey: Journey) => {
    setAlbumFilter('All');
    const idx = localizedAlbumPhotos.findIndex((p) => p.id === `journey-${journey.id}`);
    if (idx !== -1) setLightboxIdx(idx);
  };

  const openAlbumPhoto = (photoId: string) => {
    const idx = localizedAlbumPhotos.findIndex((p) => p.id === photoId);
    if (idx !== -1) setLightboxIdx(idx);
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (pathname !== '/') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setPathname('/');
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          const header = document.querySelector('header');
          const headerH =
            header?.firstElementChild?.getBoundingClientRect().height ??
            (window.innerWidth >= 640 ? 68 : 60);
          const y = target.getBoundingClientRect().top + window.scrollY - headerH;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }, 120);
      return;
    }
    // Always measure the fixed top bar row only — never the expanding/closing mobile dropdown!
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        const header = document.querySelector('header');
        const headerH =
          header?.firstElementChild?.getBoundingClientRect().height ??
          (window.innerWidth >= 640 ? 68 : 60);
        const paddedEl =
          target.tagName === 'SECTION'
            ? target
            : (target.querySelector('section') ?? target);
        const pt = parseFloat(window.getComputedStyle(paddedEl).paddingTop) || 0;
        const topOffset = Math.max(0, pt - 28);
        const y =
          target.getBoundingClientRect().top + window.scrollY - headerH + topOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  };

  if (activeRoute) {
    return (
      <RoutePage
        route={activeRoute}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigate}
      />
    );
  }

  const staticSlugs: StaticPageSlug[] = ['/about', '/services', '/gallery', '/contact', '/book'];
  if (staticSlugs.includes(pathname as StaticPageSlug)) {
    const staticGallery = localizedAlbumPhotos.map((p) => ({
      src: p.src,
      title: p.title,
      category: p.categoryLabel,
    }));
    return (
      <>
        <StaticInfoPage
          slug={pathname as StaticPageSlug}
          onBack={() => navigate('/')}
          onNavigate={navigate}
          galleryItems={staticGallery}
          onOpenLightbox={(idx) => setLightboxIdx(idx)}
        />
        <GalleryLightbox
          photos={localizedAlbumPhotos}
          activeIndex={lightboxIdx}
          onChangeIndex={setLightboxIdx}
          lang={lang}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A08] text-[#F6F2EB] antialiased">
      {/* Cinematic Force Tempo Highway Preloader (plays once per session) */}
      {preloading && (
        <Preloader
          lang={lang}
          onDone={markIntroDone}
        />
      )}

      {/* Precision Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: progressScale }}
        className="gpu-layer fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#F3DFB3]"
      />

      {/* Refined Glassmorphic Navigation */}
      <header
        className={`gpu-layer fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'glass-nav border-b border-white/[0.08] bg-[#0B0A08]/88 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#0B0A08]/80 via-[#0B0A08]/35 to-transparent'
        }`}
      >
        <div className="flex w-full items-center justify-between gap-2 px-3.5 py-3 sm:px-8 lg:px-12">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/60 p-[2px] transition group-hover:border-[#F3DFB3] sm:h-11 sm:w-11">
              <img
                src="/images/logo.webp"
                alt="Sri Sai Travels"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[12px] font-semibold tracking-[0.12em] text-[#F6F2EB] uppercase sm:text-sm sm:tracking-[0.14em]">
                {t.brandName}
              </div>
              <div className="truncate text-[9px] font-medium tracking-[0.16em] text-[#D4AF6A] uppercase sm:text-[10px] sm:tracking-[0.2em]">
                <span className="sm:hidden">{t.brandSubShort}</span>
                <span className="hidden sm:inline">{t.brandSub}</span>
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.18em] text-[#CFC7BA] uppercase lg:flex">
            {[
              [t.nav.journeys, 'gallery'],
              [t.nav.fleet, 'fleet'],
              [t.nav.howItWorks, 'experience'],
              [t.nav.reviews, 'reviews'],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(id);
                }}
                className="relative py-1 transition hover:text-[#F3DFB3] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#D4AF6A] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {label}
              </a>
            ))}

            {/* Services Compact Nested Dropdown */}
            <div className="group relative">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="relative flex items-center gap-1 py-1 transition hover:text-[#F3DFB3]"
                aria-haspopup="true"
              >
                <span>Services</span>
                <span className="text-[#D4AF6A] transition-transform duration-200 group-hover:rotate-45">+</span>
              </button>
              <div className="pointer-events-none invisible absolute top-full left-0 z-50 w-52 pt-2 opacity-0 transition-all duration-150 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-[#D4AF6A]/25 bg-[#110F0C]/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                  {[
                    {
                      region: 'Ongole & Prakasam',
                      items: [
                        { label: '12+1 AC Tempo Traveller', section: 'fleet' },
                        { label: 'Airport Pickup & Drop (Hyderabad / Vijayawada)', slug: '/vijayawada-hyderabad-car-tempo-ongole' },
                        { label: 'AC Cars (Innova / Ertiga / Etios)', section: 'fleet' },
                        { label: 'Wedding & Group Shuttles', section: 'gallery' },
                      ],
                    },
                    {
                      region: 'Andhra Pradesh',
                      items: [
                        { label: 'Srisailam, Mahanandi & Yaganti', slug: '/srisailam-tempo-traveller-ongole' },
                        { label: 'Tirupati, Tirumala & Kanipakam', slug: '/tirupati-tempo-traveller-ongole' },
                        { label: 'Vijayawada Kanaka Durga', slug: '/vijayawada-hyderabad-car-tempo-ongole' },
                      ],
                    },
                    {
                      region: 'Telangana',
                      items: [
                        { label: 'Hyderabad & RGIA Airport', slug: '/vijayawada-hyderabad-car-tempo-ongole' },
                      ],
                    },
                    {
                      region: 'Tamil Nadu',
                      items: [
                        { label: 'Arunachalam, Kanchipuram & Vellore', slug: '/all-india-tempo-traveller-ongole' },
                      ],
                    },
                    {
                      region: 'All India',
                      items: [
                        { label: 'All-India 12+1 Tempo Permits', slug: '/all-india-tempo-traveller-ongole' },
                        { label: 'Kerala, Shirdi & Varanasi Tours', slug: '/all-india-tempo-traveller-ongole' },
                        { label: 'Custom Family & Pilgrimage Tours', slug: '/all-india-tempo-traveller-ongole' },
                      ],
                    },
                  ].map((group) => (
                    <div key={group.region} className="group/sub relative">
                      <div className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-[11px] font-medium tracking-[0.06em] text-[#E6DFD3] normal-case transition group-hover/sub:bg-[#D4AF6A]/15 group-hover/sub:text-[#F3DFB3]">
                        <span>{group.region}</span>
                        <span className="text-[#D4AF6A]">+</span>
                      </div>
                      <div className="pointer-events-none invisible absolute top-0 left-full z-50 w-60 pl-1.5 opacity-0 transition-all duration-150 group-hover/sub:pointer-events-auto group-hover/sub:visible group-hover/sub:opacity-100">
                        <div className="rounded-xl border border-[#D4AF6A]/25 bg-[#110F0C]/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                          {group.items.map((item) => (
                            <a
                              key={item.label}
                              href={item.slug ?? `#${item.section}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (item.slug) {
                                  navigate(item.slug);
                                } else if (item.section) {
                                  scrollToSection(item.section);
                                }
                              }}
                              className="block rounded-lg px-3 py-2 text-[11px] font-medium tracking-[0.04em] text-[#E6DFD3] normal-case transition hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                navigate('/book');
              }}
              className="relative py-1 text-[#D4AF6A] transition hover:text-[#F3DFB3] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#D4AF6A] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              Book Now
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Language Switcher Pill (Desktop: Full native names, Mobile: Compact inside menu + hero bar) */}
            <div
              className="hidden items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5 md:flex"
              role="group"
              aria-label="Choose language"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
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
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', 'navbar')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4AF6A]/70 bg-[#D4AF6A] px-3.5 py-2 text-[10px] font-bold tracking-[0.12em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFB3] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>{t.callNow}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition hover:border-[#D4AF6A]/70 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="glass-nav overflow-hidden border-t border-white/10 bg-[#0B0A08]/95 lg:hidden"
            >
              <div className="flex flex-col px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#E6DFD3] uppercase">
                {/* Mobile Language Switcher */}
                <div className="mb-2 flex items-center gap-2 border-b border-white/[0.08] py-3">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`flex-1 cursor-pointer rounded-full py-2 text-xs font-semibold normal-case transition ${
                        lang === opt.code
                          ? 'bg-[#D4AF6A] text-[#0B0A08]'
                          : 'border border-white/15 bg-white/[0.04] text-[#CFC7BA]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {[
                  [t.nav.journeys, 'gallery'],
                  [t.nav.fleet, 'fleet'],
                  [t.nav.album, 'moments'],
                  [t.nav.howItWorks, 'experience'],
                  [t.nav.reviews, 'reviews'],
                ].map(([label, id]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="flex w-full cursor-pointer items-center justify-between border-b border-white/[0.07] py-4 text-left transition active:bg-white/[0.05] hover:text-[#D4AF6A] last:border-b-0"
                  >
                    <span>{label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]/70" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="flex w-full cursor-pointer items-center justify-between border-b border-white/[0.07] py-4 text-left transition active:bg-white/[0.05] hover:text-[#D4AF6A]"
                >
                  <span>Services</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]/70" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-semibold text-[#D4AF6A] transition active:bg-white/[0.05] hover:text-[#F3DFB3]"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Bleed Cinematic Hero Section */}
      <section
        id="top"
        ref={heroRef}
        className="relative flex flex-col overflow-hidden bg-[#0B0A08] md:min-h-[100svh] md:justify-end"
      >
        {/* MOBILE: Dedicated unblocked hero photo showing "SRI SAI TRAVELS" stickering cleanly */}
        <div className="relative w-full pt-16 md:hidden">
          <div className="relative aspect-square w-full overflow-hidden bg-[#0B0A08]">
            <img
              src="/images/hero-mobile-card.webp"
              alt="Sri Sai Travels AC Force Tempo Traveller"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/45 to-transparent" />
            <div className="absolute top-3.5 left-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-black/75 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-[#F3DFB3] uppercase">
              <Star className="h-3 w-3 fill-[#D4AF6A] text-[#D4AF6A]" />
              <span>{t.mobileBadge}</span>
            </div>
            {/* Instant Mobile Language Pill right on the hero edge for 1-tap discoverability */}
            <div
              className="absolute top-3.5 right-3.5 flex items-center rounded-full border border-white/20 bg-black/75 p-0.5"
              role="group"
              aria-label="Choose language"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  aria-label={opt.label}
                  onClick={() => setLang(opt.code)}
                  className={`cursor-pointer rounded-full px-2 py-1 text-[10px] font-bold transition ${
                    lang === opt.code
                      ? 'bg-[#D4AF6A] text-[#0B0A08]'
                      : 'text-[#CFC7BA]'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP: Full-bleed static ghat highway hero photo (framed so Tempo wheels stay clearly visible above marquee) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden md:bottom-[175px] md:block">
          <img
            src="/images/hero-desktop.webp"
            alt="Sri Sai Travels Force Tempo Traveller on Nallamala Ghat Highway"
            className="h-full w-full object-cover object-[68%_82%]"
          />
        </div>

        {/* Desktop atmospheric gradient masks for razor-sharp serif legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden bg-gradient-to-r from-[#0B0A08]/95 via-[#0B0A08]/60 to-[#0B0A08]/10 md:bottom-[175px] md:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden bg-gradient-to-t from-[#0B0A08] via-transparent to-[#0B0A08]/45 md:bottom-[175px] md:block" />

        {/* Hero Typography & Actions */}
        <div className="relative z-10 w-full px-5 pt-4 pb-10 sm:px-8 md:pt-32 md:pb-10 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: preloading ? 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D4AF6A]" />
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase sm:text-[11px]">
                {t.heroEyebrow}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,5.6vw,5.2rem)] leading-[1.02] font-medium tracking-[-0.015em] text-[#FBF8F3]">
              {t.heroTitleStart}{' '}
              <em className="bg-gradient-to-r from-[#D4AF6A] via-[#F3DFB3] to-[#C69948] bg-clip-text text-transparent italic">
                {t.heroTitleAccent}
              </em>{' '}
              {t.heroTitleEnd}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CFC7BA] sm:text-base">
              {t.heroDescPrefix}
              <span className="font-medium text-white">{t.heroDescBold}</span>
              {t.heroDescSuffix}
            </p>

            {/* Refined Action Row — Zero phone numbers displayed on buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PHONE_LINK}
                onClick={() => trackEvent('call_click', 'hero')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0B0A08] uppercase shadow-[0_12px_32px_rgba(212,175,106,0.28)] transition hover:bg-[#E7C988]"
              >
                <Phone className="h-4 w-4" />
                <span>{t.callNow}</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={waUrl(t.waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', 'hero')}
                className="glass-nav inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.08] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#25D366]/60 hover:bg-white/[0.14]"
              >
                <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                <span>{t.whatsapp}</span>
              </motion.a>

              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('gallery');
                }}
                className="inline-flex items-center gap-2 px-3 py-3 text-xs font-medium tracking-[0.16em] text-[#D8CFBF] uppercase transition hover:text-[#F3DFB3]"
              >
                <span>{t.viewTrips}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-Bleed Continuous Destination Marquee Strip (solid translucent, zero backdrop-blur flicker) */}
        <div className="relative z-10 w-full border-t border-white/[0.08] bg-[#0B0A08]/88 pt-5 pb-7">
          <div className="mb-3.5 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#A69C8E] uppercase">
              {t.marqueeLabel}
            </span>
            <span className="hidden text-[10px] tracking-[0.2em] text-[#7D7469] uppercase sm:inline">
              {t.marqueeHint}
            </span>
          </div>

          <div className="w-full overflow-hidden">
            <div className="animate-marquee-slow gap-4 pl-4 sm:gap-5 sm:pl-8">
              {[...JOURNEYS, ...JOURNEYS].map((item, idx) => {
                const jt = t.journeys[item.id];
                return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => openJourney(item)}
                  className="group relative aspect-[16/10] w-[265px] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#141210] text-left transition duration-500 hover:border-[#D4AF6A]/60 sm:w-[320px]"
                >
                  <img
                    src={item.img}
                    alt={jt?.title ?? item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <span className="font-display tabular-nums absolute top-2.5 right-3 text-lg font-medium text-white/75">
                    {item.code}
                  </span>
                  <div className="absolute inset-x-3.5 bottom-3">
                    <div className="text-[10px] font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                      {t.categories[item.category] ?? item.category}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-sm font-semibold text-white">
                      {jt?.title ?? item.title}
                    </div>
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Trust Metrics Strip */}
      <section className="border-y border-[#D4AF6A]/15 bg-[#110F0C]">
        <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06] md:grid-cols-4 md:divide-y-0">
          {t.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="px-5 py-7 text-center sm:py-9"
            >
              <div className="font-display tabular-nums text-3xl font-medium text-[#F3DFB3] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#A69C8E] uppercase sm:text-[11px]">
                {stat.label}
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="flex w-full cursor-pointer items-center justify-between border-b border-white/[0.07] py-4 text-left transition active:bg-white/[0.05] hover:text-[#D4AF6A]"
                >
                  <span>Services</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]/70" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-semibold text-[#D4AF6A] transition active:bg-white/[0.05] hover:text-[#F3DFB3]"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WARM ALABASTER SILK CONTRAST BAND — Organised Trips Gallery */}
      <section
        id="gallery"
        className="bg-[#F4EFE6] py-20 text-[#181512] sm:py-28"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Editorial Section Header + Animated Category Underline Tabs */}
          <div className="flex flex-col justify-between gap-8 border-b border-[#181512]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#9A7432]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#8E692A] uppercase">
                  {t.galleryEyebrow}
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] font-medium text-[#181512] sm:text-5xl lg:text-6xl">
                {t.galleryTitleStart} <em className="text-[#8E692A] italic">{t.galleryTitleAccent}</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625A50] sm:text-[15px]">
                {t.galleryDesc}
              </p>
            </div>

            <div className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const isActive = activeCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCat(cat);
                      setShowAll(false);
                    }}
                    className={`relative shrink-0 cursor-pointer px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                      isActive
                        ? 'text-[#181512]'
                        : 'text-[#7A7165] hover:text-[#181512]'
                    }`}
                  >
                    {t.categories[cat] ?? cat}
                    {isActive && (
                      <motion.span
                        layoutId="galleryActiveTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute right-2 bottom-0 left-2 h-[2px] bg-[#9A7432]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Editorial Gallery Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            <AnimatePresence mode="popLayout">
              {visibleJourneys.map((trip, idx) => {
                const isHeroFeature = activeCat === 'All' && idx === 0;
                const jt = t.journeys[trip.id];
                return (
                  <motion.article
                    key={trip.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => openJourney(trip)}
                    className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#181512]/10 bg-white shadow-[0_6px_28px_rgba(24,21,18,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(24,21,18,0.14)] ${
                      isHeroFeature ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#E7E0D4] ${
                        isHeroFeature
                          ? 'aspect-[16/10] sm:aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={trip.img}
                        alt={jt?.title ?? trip.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />

                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#181512] uppercase shadow-sm">
                        <span>{trip.code}</span>
                        <span className="h-1 w-1 rounded-full bg-[#9A7432]" />
                        <span>{t.categories[trip.category] ?? trip.category}</span>
                      </div>

                      <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#181512] shadow-md transition duration-300 group-hover:scale-110 group-hover:bg-[#181512] group-hover:text-[#F3DFB3]">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.1em] text-[#8E692A] uppercase">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" />
                            {jt?.route ?? trip.route}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#6E6559]">
                            <Clock className="h-3 w-3" />
                            {jt?.duration ?? trip.duration}
                          </span>
                        </div>
                        <h3 className="font-display mt-2.5 text-2xl font-semibold leading-tight text-[#181512] sm:text-[28px]">
                          {jt?.title ?? trip.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#5E564C]">
                          {jt?.caption ?? trip.caption}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#181512]/10 pt-4 text-xs font-medium text-[#4A433B]">
                        <span>{jt?.vehicle ?? trip.vehicle}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#181512] transition group-hover:text-[#8E692A]">
                          {t.explore}
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Animated View More Toggle */}
          {filteredJourneys.length > (activeCat === 'All' ? 5 : 6) && (
            <div className="mt-12 text-center">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#181512] bg-[#181512] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-[#F4EFE6] uppercase shadow-lg transition hover:bg-[#2E2923]"
              >
                <span>
                  {showAll
                    ? t.showFewer
                    : `${t.viewMorePrefix} (${
                        filteredJourneys.length - (activeCat === 'All' ? 5 : 6)
                      } ${t.viewMoreSuffix})`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showAll ? 'rotate-180' : ''
                  }`}
                />
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Scroll-Driven Ongole Route Atlas */}
      <ScrollHighway lang={lang} onNavigate={navigate} />

      {/* Scroll-Driven Highway Timeline */}
      <div id="experience">
        <JourneyTimeline lang={lang} />
      </div>

      {/* Scalable Client Trip Moments Vault (Built for 10 / 20 / 30 / 100+ Photos!) */}
      <section
        id="moments"
        className="border-t border-white/[0.08] bg-[#110F0C] py-20 sm:py-28"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D4AF6A]" />
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
                  <Images className="h-3.5 w-3.5" />
                  <span>{t.album.eyebrowPrefix} · {localizedAlbumPhotos.length} {t.album.photosWord}</span>
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl font-medium text-[#F6F2EB] sm:text-5xl">
                {t.album.titleStart} <em className="text-[#D4AF6A] italic">{t.album.titleAccent}</em>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A69C8E] sm:text-[15px]">
                {t.album.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {ALBUM_FILTERS.map((cat) => {
                const active = albumFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setAlbumFilter(cat);
                      setAlbumVisibleCount(6);
                    }}
                    className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                      active
                        ? 'bg-[#D4AF6A] text-[#0B0A08]'
                        : 'border border-white/15 bg-white/[0.03] text-[#CFC7BA] hover:border-[#D4AF6A]/45 hover:text-white'
                    }`}
                  >
                    {t.categories[cat] ?? cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Photo Wall Grid */}
          <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleAlbum.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, delay: (idx % 6) * 0.03 }}
                  onClick={() => openAlbumPhoto(photo.id)}
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#181512] text-left transition hover:border-[#D4AF6A]/65"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 transition group-hover:opacity-100" />
                  <div className="absolute inset-x-3 bottom-2.5 sm:inset-x-3.5 sm:bottom-3">
                    <div className="text-[9px] font-semibold tracking-[0.16em] text-[#D4AF6A] uppercase sm:text-[10px]">
                      {photo.categoryLabel}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-xs font-semibold text-white sm:text-[13px]">
                      {photo.title}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {/* Pagination Controls (Scales Cleanly to 30+ / 100+ Photos) */}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <span className="tabular-nums text-[11px] font-medium tracking-[0.16em] text-[#8A8073] uppercase">
              {t.album.showing(visibleAlbum.length, filteredAlbum.length)}
            </span>

            {filteredAlbum.length > 6 && (
              <button
                type="button"
                onClick={() => {
                  if (visibleAlbum.length < filteredAlbum.length) {
                    setAlbumVisibleCount((c) => c + 6);
                  } else {
                    setAlbumVisibleCount(6);
                    scrollToSection('moments');
                  }
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF6A]/55 bg-[#D4AF6A]/10 px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#F3DFB3] uppercase transition hover:bg-[#D4AF6A] hover:text-[#0B0A08]"
              >
                <span>
                  {visibleAlbum.length < filteredAlbum.length
                    ? t.album.loadMore
                    : t.album.showLess}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    visibleAlbum.length >= filteredAlbum.length ? 'rotate-180' : ''
                  }`}
                />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                const firstId = filteredAlbum[0]?.id;
                const targetIdx = firstId
                  ? localizedAlbumPhotos.findIndex((p) => p.id === firstId)
                  : 0;
                setLightboxIdx(targetIdx >= 0 ? targetIdx : 0);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#D4AF6A]/60"
            >
              <Images className="h-3.5 w-3.5 text-[#D4AF6A]" />
              <span>{t.album.openFilmstrip}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Studio Fleet Showcase (Dark Obsidian) */}
      <section
        id="fleet"
        className="border-t border-white/[0.08] bg-[#0B0A08] py-24 sm:py-32"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D4AF6A]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D4AF6A] uppercase">
                  {t.fleet.eyebrow}
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl font-medium text-[#F6F2EB] sm:text-5xl">
                {t.fleet.titleStart} <em className="text-[#D4AF6A] italic">{t.fleet.titleAccent}</em> {t.fleet.titleEnd}
              </h2>
            </div>

            {/* Interactive Fleet Switcher */}
            <div className="flex flex-wrap gap-2">
              {FLEET_OPTIONS.map((fleet) => {
                const active = fleet.id === activeFleetId;
                const ft = t.fleet.items[fleet.id];
                return (
                  <button
                    key={fleet.id}
                    type="button"
                    onClick={() => setActiveFleetId(fleet.id)}
                    className={`relative cursor-pointer rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                      active
                        ? 'bg-[#D4AF6A] text-[#0B0A08]'
                        : 'border border-white/15 bg-white/[0.03] text-[#CFC7BA] hover:border-[#D4AF6A]/45 hover:text-white'
                    }`}
                  >
                    {ft?.label ?? fleet.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {(() => {
              const ft = t.fleet.items[activeFleet.id];
              return (
            <motion.div
              key={activeFleet.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid items-center gap-8 overflow-hidden rounded-3xl border border-[#D4AF6A]/18 bg-[#12100D] lg:grid-cols-12"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-7 lg:aspect-[16/10.5]">
                <img
                  src={activeFleet.image}
                  alt={ft?.label ?? activeFleet.label}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12100D]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#12100D]/40" />
                <span className="absolute top-5 left-5 rounded-full border border-[#D4AF6A]/50 bg-black/78 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#F3DFB3] uppercase">
                  {ft?.capacity ?? activeFleet.capacity}
                </span>
              </div>

              <div className="p-7 sm:p-10 lg:col-span-5 lg:p-12">
                <div className="text-[11px] font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                  {ft?.tagline ?? activeFleet.tagline}
                </div>
                <h3 className="font-display mt-3 text-3xl font-medium text-[#F6F2EB] sm:text-4xl">
                  {ft?.label ?? activeFleet.label}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#B2A89A] sm:text-[15px]">
                  {ft?.description ?? activeFleet.description}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {(ft?.specs ?? activeFleet.specs).map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#E5DDD0]"
                    >
                      <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 text-[#D4AF6A]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs text-[#B2A89A]">
                  <span className="font-semibold text-[#D4AF6A]">{t.fleet.idealForLabel}: </span>
                  {ft?.idealFor ?? activeFleet.idealFor}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={PHONE_LINK}
                    onClick={() => trackEvent('call_click', `fleet_${activeFleet.id}`)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{t.callNow}</span>
                  </a>
                  <a
                    href={waUrl(t.waMessages.fleet(ft?.label ?? activeFleet.label))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', `fleet_${activeFleet.id}`)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#25D366]/60 hover:bg-white/[0.1]"
                  >
                    <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                    <span>{t.whatsapp}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="flex w-full cursor-pointer items-center justify-between border-b border-white/[0.07] py-4 text-left transition active:bg-white/[0.05] hover:text-[#D4AF6A]"
                >
                  <span>Services</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]/70" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-semibold text-[#D4AF6A] transition active:bg-white/[0.05] hover:text-[#F3DFB3]"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]" />
                </button>
              </div>
            </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </section>

      {/* High-Impact Trust & Reviews Section (Warm Silk Contrast) */}
      <section id="reviews" className="bg-[#F4EFE6] py-20 text-[#181512] sm:py-28">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-8 border-b border-[#181512]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#9A7432]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#8E692A] uppercase">
                  {t.reviews.eyebrow}
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] font-medium text-[#181512] sm:text-5xl">
                {t.reviews.titleStart} <em className="text-[#8E692A] italic">{t.reviews.titleAccent}</em> {t.reviews.titleEnd}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 rounded-2xl border border-[#181512]/10 bg-white px-5 py-3 shadow-sm">
                <GoogleGlyph className="h-6 w-6" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="tabular-nums text-base font-bold text-[#181512]">5.0</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#D49B2A] text-[#D49B2A]" />
                      ))}
                    </div>
                  </div>
                  <div className="text-[10px] font-semibold tracking-[0.14em] text-[#6E6559] uppercase">
                    {t.reviews.verifiedGoogle}
                  </div>
                </div>
              </div>

              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#181512] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F4EFE6] uppercase transition hover:bg-[#2F2923]"
              >
                <Star className="h-3.5 w-3.5 fill-[#D4AF6A] text-[#D4AF6A]" />
                <span>{t.reviews.writeReview}</span>
              </a>
            </div>
          </div>

          {/* Authentic Proprietor & Lead Driver Trust Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid overflow-hidden rounded-3xl border border-[#181512]/10 bg-white shadow-[0_10px_36px_rgba(24,21,18,0.07)] lg:grid-cols-12"
          >
            <div className="relative aspect-[16/14] w-full overflow-hidden bg-[#E7E0D4] sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
              <img
                src="/images/driver-with-van.webp"
                alt="Vasu — Proprietor and Lead Driver, Sri Sai Travels Ongole"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#181512] uppercase shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                <span>{t.reviews.ownerBadge}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <div className="text-[11px] font-semibold tracking-[0.22em] text-[#8E692A] uppercase">
                {t.reviews.ownerEyebrow}
              </div>
              <h3 className="font-display mt-2 text-3xl font-medium leading-tight text-[#181512] sm:text-4xl">
                {t.reviews.ownerTitleStart} <em className="text-[#8E692A] italic">{t.reviews.ownerTitleAccent}</em> {t.reviews.ownerTitleEnd}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A5248] sm:text-[15px]">
                {t.reviews.ownerDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {t.reviews.ownerChips.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#181512]/10 bg-[#F4EFE6] px-3.5 py-1.5 text-[11px] font-medium text-[#3E372F]"
                  >
                    <Check className="h-3 w-3 text-[#8E692A]" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={PHONE_LINK}
                  onClick={() => trackEvent('call_click', 'owner_section')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#181512] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F4EFE6] uppercase transition hover:bg-[#2F2923]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{t.callNow}</span>
                </a>
                <a
                  href={waUrl(t.waMessages.owner)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'owner_section')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#181512]/20 bg-white px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#181512] uppercase transition hover:border-[#25D366]"
                >
                  <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                  <span>{t.whatsapp}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Honest Service Trust Pillars (Zero fabricated reviewer names!) */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TRUST_CARDS[lang].map((card, i) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-[#181512]/10 bg-white p-7 shadow-[0_6px_26px_rgba(24,21,18,0.05)]"
              >
                <div>
                  <span className="rounded-full bg-[#F4EFE6] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#8E692A] uppercase">
                    {card.tag}
                  </span>
                  <h3 className="font-display mt-4 text-2xl leading-snug font-semibold text-[#181512]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5248]">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-[#181512]/8 pt-4 text-xs font-medium text-[#3E372F]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{card.meta}</span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Live Google Maps Reviews Banner */}
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#181512]/12 bg-[#181512] p-6 text-[#F4EFE6] sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                <GoogleGlyph className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[10px] font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
                  {GOOGLE_LIVE_COPY[lang].badge}
                </div>
                <h3 className="font-display mt-1 text-2xl font-medium text-white">
                  {GOOGLE_LIVE_COPY[lang].title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#CFC7BA] sm:text-sm">
                  {GOOGLE_LIVE_COPY[lang].desc}
                </p>
              </div>
            </div>

            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('review_click', 'google_banner')}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#D4AF6A] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFB3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181512]"
            >
              <Star className="h-3.5 w-3.5 fill-[#0B0A08]" />
              <span>{GOOGLE_LIVE_COPY[lang].cta}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Local SEO FAQ Accordion (Matches FAQPage JSON-LD Schema) */}
      <LocalSeoFaq lang={lang} />

      {/* Grand Finale Full-Bleed Atmospheric CTA */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <img
          src="/images/cta-highway.webp"
          alt="Scenic South Indian ghat highway leading toward a hilltop temple at dusk"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A08]/80 via-[#0B0A08]/60 to-[#0B0A08]" />

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-black/70 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#F3DFB3] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#D4AF6A]" />
            <span>{t.cta.badge}</span>
          </div>

          <h2 className="font-display mt-6 text-4xl leading-[1.06] font-medium text-white sm:text-6xl">
            {t.cta.titleStart} <em className="text-[#F3DFB3] italic">{t.cta.titleAccent}</em>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#D8CFBF] sm:text-base">
            {t.cta.desc}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', 'cta_finale')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF6A] px-8 py-4 text-xs font-bold tracking-[0.14em] text-[#0B0A08] uppercase shadow-[0_14px_38px_rgba(212,175,106,0.3)] transition hover:bg-[#E7C988]"
            >
              <Phone className="h-4 w-4" />
              <span>{t.callNow}</span>
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={waUrl(t.waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', 'cta_finale')}
              className="glass-nav inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.1] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#25D366]/60 hover:bg-white/[0.16]"
            >
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
              <span>{t.whatsapp}</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Refined Minimal Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0B0A08] px-5 pt-14 pb-28 sm:px-8 md:pb-14 lg:px-12">
        <div className="mx-auto flex w-full flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/logo.webp"
              alt="Sri Sai Travels"
              className="h-12 w-12 rounded-full border border-[#D4AF6A]/50 object-cover"
            />
            <div>
              <div className="text-sm font-semibold tracking-[0.16em] text-white uppercase">
                {t.brandName}
              </div>
              <div className="mt-0.5 text-xs text-[#9E9589]">
                {t.footer.location}
              </div>
              <div className="mt-1 text-xs text-[#D4AF6A]">
                {GOOGLE_LIVE_COPY[lang].phoneLabel}:{' '}
                <a
                  href={PHONE_LINK}
                  onClick={() => trackEvent('call_click', 'footer_text')}
                  className="font-semibold tracking-wide underline-offset-4 hover:underline"
                >
                  +91 94925 49639
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] font-medium tracking-[0.16em] text-[#A69C8E] uppercase">
            <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="transition hover:text-[#D4AF6A]">Home</a>
            <a href="/about" onClick={(e) => { e.preventDefault(); navigate('/about'); }} className="transition hover:text-[#D4AF6A]">About Company</a>
            <a href="/services" onClick={(e) => { e.preventDefault(); navigate('/services'); }} className="transition hover:text-[#D4AF6A]">Services</a>
            <a href="/gallery" onClick={(e) => { e.preventDefault(); navigate('/gallery'); }} className="transition hover:text-[#D4AF6A]">Gallery</a>
            <a href="#fleet" onClick={(e) => { e.preventDefault(); scrollToSection('fleet'); }} className="transition hover:text-[#D4AF6A]">{t.nav.fleet}</a>
            <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('/contact'); }} className="transition hover:text-[#D4AF6A]">Contact Us</a>
            <a href="/book" onClick={(e) => { e.preventDefault(); navigate('/book'); }} className="transition hover:text-[#D4AF6A]">Book Now</a>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#D4AF6A]"
            >
              {t.footer.googleReviews}
            </a>
          </div>
        </div>

        {/* Social Media & Location Icon Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="https://www.facebook.com/share/1EHuekWWnj/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sri Sai Travels on Facebook"
            title="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#CFC7BA] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/srisaitravelsongole?utm_source=qr&avpt=MTlkd2NzZmc3d3RiOQ=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sri Sai Travels on Instagram"
            title="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#CFC7BA] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
            </svg>
          </a>
          <a
            href="https://maps.app.goo.gl/8mPSNRG7xZr2MX8x5"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sri Sai Travels on Google Maps"
            title="Google Maps Location"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#CFC7BA] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
            </svg>
          </a>
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-6 text-center text-[11px] text-[#787065]">
          © {CURRENT_YEAR} {t.footer.copyright}
        </div>
      </footer>

      {/* Click-outside backdrop to dismiss mobile navigation menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[45] cursor-default bg-black/60 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Precision Floating Action Dock (reveals cleanly on scroll; auto-hides over Route Atlas & open mobile menu) */}
      <div
        className={`bottom-safe fixed right-4 left-4 z-40 flex items-center justify-center transition-all duration-300 md:right-6 md:left-auto ${
          hideDockForAtlas || !showMobileDock || mobileMenuOpen
            ? 'translate-y-16 opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100 pointer-events-auto'
        }`}
      >
        <div className="glass-nav flex w-full max-w-sm items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#110F0C]/90 p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.65)] md:w-auto">
          <a
            href={waUrl(t.waMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', 'floating_dock')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-white/[0.08] md:flex-none"
          >
            <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
            <span>{t.whatsapp}</span>
          </a>
          <a
            href={PHONE_LINK}
            onClick={() => trackEvent('call_click', 'floating_dock')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988] md:flex-none"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{t.callNow}</span>
          </a>
        </div>
      </div>

      {/* Scalable Lightroom-Style Fullscreen Gallery Filmstrip Lightbox */}
      <GalleryLightbox
        photos={localizedAlbumPhotos}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        lang={lang}
      />
    </div>
  );
}
