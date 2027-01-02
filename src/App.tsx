import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Images,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  CATEGORIES,
  FLEET_OPTIONS,
  GOOGLE_MAPS_PLACE_URL,
  JOURNEYS,
  matchesCategory,
  mapsDeviceUrl,
  PHONE_DISPLAY,
  PHONE_LINK,
  type Journey,
  type TripCategory,
  waUrl,
} from './data/siteData';
import {
  getGalleryByJourneyId,
  getGallerySection,
  SECTION_GALLERIES,
  type GallerySectionKey,
} from './data/sectionGallery';
import { COPY, LANG_OPTIONS, type Lang } from './data/translations';
import { GOOGLE_LIVE_COPY, TRUST_CARDS } from './data/tripExtras';
import { ROUTE_GUIDES, SITE_URL } from './data/routes';
import { UI_COPY } from './data/uiCopy';
import { trackEvent } from './utils/track';
import { DirectionsGlyph, GoogleGlyph, WhatsAppGlyph } from './components/Icons';
import { Preloader } from './components/Preloader';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ScrollHighway } from './components/ScrollHighway';
import { GalleryLightbox, type AlbumPhoto } from './components/GalleryLightbox';
import { LocalSeoFaq } from './components/LocalSeoFaq';
import { RoutePage } from './components/RoutePage';
import { ReviewPage } from './components/ReviewPage';
import { StaticInfoPage, type StaticPageSlug } from './components/StaticInfoPage';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SearchModal } from './components/SearchModal';
import type { SearchPlace } from './data/searchPlaces';

const INTRO_SEEN_KEY = 'sst_intro_seen';
const STATIC_SLUGS: StaticPageSlug[] = ['/about', '/services', '/gallery', '/contact', '/book'];

function normalizePath(raw: string): string {
  return raw.replace(/\/+$/, '') || '/';
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('sst_lang');
      if (saved === 'en' || saved === 'te' || saved === 'hi' || saved === 'ta') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });
  const t = COPY[lang];
  const ui = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('sst_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const [scrolled, setScrolled] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [hideDock, setHideDock] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<TripCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [activeFleetId, setActiveFleetId] = useState(FLEET_OPTIONS[0].id);
  const [albumSection, setAlbumSection] = useState<GallerySectionKey>('srisailam');
  const [albumScrollState, setAlbumScrollState] = useState({ left: false, right: true });
  const albumRailRef = useRef<HTMLDivElement>(null);
  const [lightboxState, setLightboxState] = useState<{ photos: AlbumPhoto[]; index: number } | null>(null);

  useEffect(() => {
    const onPop = () => {
      const next = normalizePath(window.location.pathname);
      setMobileMenuOpen(false);
      setLightboxState(null);
      setPathname(next);
      window.requestAnimationFrame(() => {
        if (window.location.hash) {
          const target = document.getElementById(window.location.hash.slice(1));
          if (target) {
            const headerH = window.innerWidth >= 640 ? 68 : 60;
            window.scrollTo({
              top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH),
              behavior: 'auto',
            });
            return;
          }
        }
        const savedY = scrollPositionsRef.current.get(next) ?? 0;
        window.scrollTo({ top: savedY, behavior: 'auto' });
      });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (nextPath: string) => {
    const clean = normalizePath(nextPath);
    scrollPositionsRef.current.set(pathname, window.scrollY);
    setMobileMenuOpen(false);
    setLightboxState(null);
    if (clean !== pathname) {
      window.history.pushState({}, '', clean);
      setPathname(clean);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Sync homepage SEO tags whenever on `/` or language changes
  useEffect(() => {
    if (pathname === '/') {
      document.title = ui.seo.homeTitle;
      document.querySelector('meta[name="description"]')?.setAttribute('content', ui.seo.homeDesc);
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}/`);
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', ui.seo.homeTitle);
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', ui.seo.homeDesc);
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${SITE_URL}/`);
      document.querySelector('meta[property="og:locale"]')?.setAttribute('content', ui.seo.ogLocale);
      document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', ui.seo.homeTitle);
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', ui.seo.homeDesc);
    }
  }, [pathname, ui.seo.homeTitle, ui.seo.homeDesc, ui.seo.ogLocale]);

  const activeRoute = ROUTE_GUIDES.find((r) => `/${r.slug}` === pathname) ?? null;
  const isStaticPage = STATIC_SLUGS.includes(pathname as StaticPageSlug);
  const isNotFound = pathname !== '/' && !activeRoute && !isStaticPage;

  // Show the Welcome intro on initial load of `/` across ALL mobile & desktop browsers
  // (including iOS Low Power / Android Battery Saver). Internal SPA navigation never remounts App,
  // so it never replays while browsing pages.
  const [preloading, setPreloading] = useState(() => {
    try {
      if (normalizePath(window.location.pathname) !== '/') return false;
      if (window.location.hash) return false;
      return true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (pathname !== '/' || window.location.hash) {
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }
  }, [pathname]);

  const markIntroDone = () => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setPreloading(false);
  };

  // Scroll directly to hash anchor on initial homepage load
  useEffect(() => {
    if (pathname === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const headerH = window.innerWidth >= 640 ? 68 : 60;
          window.scrollTo({
            top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH),
            behavior: 'auto',
          });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 1000 : 140,
    damping: prefersReducedMotion ? 100 : 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        const next = y > 36;
        return prev === next ? prev : next;
      });
      setShowMobileDock((prev) => {
        const next = y > 380;
        return prev === next ? prev : next;
      });
      const atlasEl = document.getElementById('route-atlas');
      const footerEl = document.querySelector('footer');
      let shouldHide = false;
      if (atlasEl) {
        const r = atlasEl.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > window.innerHeight * 0.12) {
          shouldHide = true;
        }
      }
      if (footerEl) {
        const fr = footerEl.getBoundingClientRect();
        if (fr.top < window.innerHeight - 16) {
          shouldHide = true;
        }
      }
      setHideDock((prev) => (prev === shouldHide ? prev : shouldHide));
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };
    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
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
      : JOURNEYS.filter((j) => matchesCategory(j, activeCat));

  const visibleJourneys = showAll
    ? filteredJourneys
    : filteredJourneys.slice(0, activeCat === 'All' ? 5 : 6);

  const activeFleet =
    FLEET_OPTIONS.find((f) => f.id === activeFleetId) ?? FLEET_OPTIONS[0];

  const formatCategoryLabel = (item: { category: string; extraCategories?: string[] }) => {
    const primary = t.categories[item.category] ?? item.category;
    if (!item.extraCategories || item.extraCategories.length === 0) return primary;
    const extras = item.extraCategories.map((c) => t.categories[c] ?? c);
    return [primary, ...extras].join(' · ');
  };

  const toAlbumPhotos = (sectionKey: GallerySectionKey): AlbumPhoto[] => {
    const meta = getGallerySection(sectionKey);
    const journey = meta.journeyId
      ? JOURNEYS.find((j) => j.id === meta.journeyId)
      : undefined;
    const jt = meta.journeyId ? t.journeys[meta.journeyId] : undefined;
    const categoryLabel = journey ? formatCategoryLabel(journey) : meta.label[lang];
    return meta.photos.map((photo) => ({
      id: photo.id,
      src: photo.src,
      title: photo.title[lang],
      subtitle: photo.subtitle[lang],
      category: journey?.category ?? 'Our Fleet',
      extraCategories: journey?.extraCategories,
      categoryLabel,
      highlights: jt?.highlights ?? journey?.highlights,
      mapsRouteUrl: journey?.mapsRouteUrl,
    }));
  };

  const activeSectionAlbum = useMemo<AlbumPhoto[]>(
    () => toAlbumPhotos(albumSection),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [albumSection, lang, t]
  );

  const totalGalleryCount = useMemo(
    () =>
      SECTION_GALLERIES.reduce(
        (sum, sec) => sum + getGallerySection(sec.key).photos.length,
        0
      ),
    []
  );

  const updateAlbumScrollState = () => {
    const el = albumRailRef.current;
    if (!el) return;
    setAlbumScrollState({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    const el = albumRailRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    const id = window.requestAnimationFrame(updateAlbumScrollState);
    const onResize = () => updateAlbumScrollState();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('resize', onResize);
    };
  }, [albumSection, activeSectionAlbum.length]);

  const scrollAlbumRail = (dir: -1 | 1) => {
    const el = albumRailRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.82));
    el.scrollBy({ left: dir * step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const openJourney = (journey: Journey) => {
    const section = getGalleryByJourneyId(journey.id);
    if (section) {
      setLightboxState({ photos: toAlbumPhotos(section.key), index: 0 });
    }
  };

  const openAlbumPhoto = (photoId: string) => {
    const idx = activeSectionAlbum.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setLightboxState({ photos: activeSectionAlbum, index: idx });
    }
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
    if (pathname !== '/') {
      scrollPositionsRef.current.set(pathname, window.scrollY);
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
          window.scrollTo({ top: Math.max(0, y), behavior });
        }
      }, 120);
      return;
    }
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
        window.scrollTo({ top: Math.max(0, y), behavior });
      }
    });
  };

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key === '/' && !searchOpen) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [searchOpen]);

  const openJourneyById = (journeyId: number) => {
    const section = getGalleryByJourneyId(journeyId);
    const openSection = () => {
      if (section) {
        setAlbumSection(section.key);
        setLightboxState({ photos: toAlbumPhotos(section.key), index: 0 });
      }
    };
    if (pathname !== '/') {
      scrollPositionsRef.current.set(pathname, window.scrollY);
      window.history.pushState({}, '', '/#gallery');
      setPathname('/');
      window.setTimeout(() => {
        const target = document.getElementById('gallery');
        if (target) {
          const headerH = window.innerWidth >= 640 ? 68 : 60;
          window.scrollTo({
            top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH),
            behavior: 'auto',
          });
        }
        openSection();
      }, 120);
    } else {
      openSection();
    }
  };

  const handleSelectSearchPlace = (place: SearchPlace) => {
    const { action } = place;
    if (action.type === 'route') {
      navigate(`/${action.slug}`);
      return;
    }
    if (action.type === 'page') {
      navigate(action.slug);
      return;
    }
    if (action.type === 'fleet') {
      setActiveFleetId(action.fleetId);
      scrollToSection('fleet');
      return;
    }
    if (action.type === 'journey') {
      openJourneyById(action.journeyId);
    }
  };

  const sharedHeader = (
    <SiteHeader
      lang={lang}
      onChangeLang={setLang}
      pathname={pathname}
      scrolled={scrolled}
      onNavigate={navigate}
      onScrollToSection={scrollToSection}
      onSelectFleet={setActiveFleetId}
      onOpenJourney={openJourneyById}
      onOpenSearch={() => setSearchOpen(true)}
      mobileMenuOpen={mobileMenuOpen}
      setMobileMenuOpen={setMobileMenuOpen}
    />
  );

  const searchModal = (
    <SearchModal
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      lang={lang}
      onSelectPlace={handleSelectSearchPlace}
    />
  );

  const mobileMenuBackdrop = (
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.button
          type="button"
          aria-label={ui.aria.closeMenu}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-[45] cursor-default bg-black/60 lg:hidden"
        />
      )}
    </AnimatePresence>
  );

  const dockVisible = pathname === '/' && !hideDock && showMobileDock && !mobileMenuOpen;
  const showBackToTop = showMobileDock && !mobileMenuOpen && !searchOpen && !lightboxState;

  const backToTopButton = (
    <button
      type="button"
      onClick={(e) => {
        e.currentTarget.blur();
        const startY = window.scrollY;
        const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
        window.scrollTo({ top: 0, behavior });
        if (behavior === 'smooth') {
          window.setTimeout(() => {
            if (window.scrollY >= startY - 4 && window.scrollY > 40) {
              window.scrollTo({ top: 0, behavior: 'auto' });
            }
          }, 260);
        }
      }}
      aria-label={ui.aria.backToTop}
      title={ui.aria.backToTop}
      className={`fixed right-4 z-[41] flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#E28F6E]/45 bg-[#16100D]/95 text-[#F4C9B6] shadow-[0_14px_34px_rgba(0,0,0,0.6)] transition-[opacity,transform,background-color,border-color] duration-300 active:scale-95 active:border-[#E28F6E] active:bg-[#E28F6E] active:text-[#120D0B] [@media(hover:hover)]:hover:border-[#E28F6E] [@media(hover:hover)]:hover:bg-[#E28F6E] [@media(hover:hover)]:hover:text-[#120D0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] md:right-6 ${
        dockVisible ? 'bottom-[calc(max(1rem,env(safe-area-inset-bottom))+64px)]' : 'bottom-safe'
      } ${
        showBackToTop
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );

  // Route Guides
  if (activeRoute) {
    return (
      <div className="min-h-screen bg-[#120D0B] text-[#FAF3EC] antialiased">
        {sharedHeader}
        <RoutePage route={activeRoute} lang={lang} onNavigate={navigate} />
        {mobileMenuBackdrop}
        {searchModal}
        {backToTopButton}
        <GalleryLightbox
          photos={lightboxState?.photos ?? []}
          activeIndex={lightboxState?.index ?? null}
          onChangeIndex={(next) =>
            setLightboxState((prev) =>
              next === null || !prev ? null : { ...prev, index: next }
            )
          }
          lang={lang}
        />
      </div>
    );
  }

  // Dedicated 1-tap Review Helper Page (/review)
  if (pathname === '/review') {
    return (
      <div className="min-h-screen bg-[#120D0B] text-[#FAF3EC] antialiased">
        {sharedHeader}
        <ReviewPage lang={lang} onNavigate={navigate} />
        <SiteFooter lang={lang} onNavigate={navigate} />
        {mobileMenuBackdrop}
        {searchModal}
        {backToTopButton}
      </div>
    );
  }

  // Static Info Pages
  if (isStaticPage) {
    const openSectionLightbox = (sectionKey: GallerySectionKey, idx: number) => {
      setLightboxState({ photos: toAlbumPhotos(sectionKey), index: idx });
    };
    return (
      <div className="min-h-screen bg-[#120D0B] text-[#FAF3EC] antialiased">
        {sharedHeader}
        <StaticInfoPage
          slug={pathname as StaticPageSlug}
          lang={lang}
          onNavigate={navigate}
          onOpenSectionLightbox={openSectionLightbox}
        />
        {mobileMenuBackdrop}
        {searchModal}
        {backToTopButton}
        <GalleryLightbox
          photos={lightboxState?.photos ?? []}
          activeIndex={lightboxState?.index ?? null}
          onChangeIndex={(next) =>
            setLightboxState((prev) =>
              next === null || !prev ? null : { ...prev, index: next }
            )
          }
          lang={lang}
        />
      </div>
    );
  }

  // SPA Catch-All 404 Page
  if (isNotFound) {
    return (
      <div className="flex min-h-screen flex-col bg-[#120D0B] text-[#FAF3EC] antialiased">
        {sharedHeader}
        <main className="mx-auto flex flex-1 max-w-xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
          <div className="text-[11px] font-semibold tracking-[0.24em] text-[#E28F6E] uppercase">
            {ui.notFound.eyebrow}
          </div>
          <h1 className="font-display mt-3 text-4xl font-medium text-white sm:text-5xl">
            {ui.notFound.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#D6C9BE] sm:text-base">
            {ui.notFound.desc}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#E28F6E] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{ui.notFound.backHome}</span>
            </a>
            <a
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', 'not_found')}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#E28F6E]/60"
            >
              <Phone className="h-4 w-4" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </main>
        <SiteFooter onNavigate={navigate} lang={lang} />
        {mobileMenuBackdrop}
        {searchModal}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#120D0B] text-[#FAF3EC] antialiased">
      {/* AnimatePresence wraps Preloader so exit curtain slide plays cleanly */}
      <AnimatePresence>
        {preloading && <Preloader key="sst-preloader" lang={lang} onDone={markIntroDone} />}
      </AnimatePresence>

      {/* Precision Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: progressScale }}
        className="gpu-layer fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#B54524] via-[#E28F6E] to-[#F4C9B6]"
      />

      {sharedHeader}

      {/* Full-Bleed Cinematic Hero Section */}
      <section
        id="top"
        className="relative flex flex-col overflow-hidden bg-[#120D0B] md:min-h-[100svh] md:justify-end"
      >
        {/* MOBILE: Dedicated unblocked hero photo showing "SRI SAI TRAVELS" stickering cleanly */}
        <div className="relative w-full pt-16 md:hidden">
          <div className="relative aspect-square w-full overflow-hidden bg-[#120D0B]">
            <img
              src="/images/hero-mobile-card.webp"
              alt={ui.aria.heroMobileAlt}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#120D0B] via-[#120D0B]/45 to-transparent" />
            <div className="absolute top-3.5 left-4 inline-flex items-center gap-1.5 rounded-full border border-[#E28F6E]/45 bg-black/80 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-[#F4C9B6] uppercase">
              <Star className="h-3 w-3 fill-[#E28F6E] text-[#E28F6E]" />
              <span>{t.mobileBadge}</span>
            </div>
            {/* Instant Mobile Language Pill */}
            <div
              className="absolute top-3.5 right-3.5 flex items-center rounded-full border border-white/20 bg-black/80 p-0.5"
              role="group"
              aria-label={ui.aria.chooseLanguage}
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  lang={opt.code}
                  aria-label={`${opt.short} - ${opt.label}`}
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`cursor-pointer rounded-full px-2 py-1 text-[10px] font-bold transition ${
                    lang === opt.code
                      ? 'bg-[#E28F6E] text-[#120D0B]'
                      : 'text-[#D6C9BE]'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP: Full-bleed static ghat highway hero photo */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden md:bottom-[175px] md:block">
          <img
            src="/images/hero-desktop.webp"
            alt={ui.aria.heroDesktopAlt}
            fetchPriority="high"
            className="h-full w-full object-cover object-[72%_78%]"
          />
        </div>

        {/* Desktop atmospheric gradient masks */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden bg-gradient-to-r from-[#120D0B]/95 via-[#120D0B]/60 to-[#120D0B]/10 md:bottom-[175px] md:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden bg-gradient-to-t from-[#120D0B] via-transparent to-[#120D0B]/45 md:bottom-[175px] md:block" />

        {/* Hero Typography & Actions */}
        <div className="relative z-10 w-full px-5 pt-4 pb-10 sm:px-8 md:pt-32 md:pb-10 lg:px-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: preloading ? 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#E28F6E]" />
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase sm:text-[11px]">
                {t.heroEyebrow}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,5.6vw,5.2rem)] leading-[1.02] font-medium tracking-[-0.015em] text-[#FDF8F3]">
              {t.heroTitleStart}{' '}
              <em className="bg-gradient-to-r from-[#E28F6E] via-[#F4C9B6] to-[#C75B38] bg-clip-text text-transparent italic">
                {t.heroTitleAccent}
              </em>{' '}
              {t.heroTitleEnd}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#D6C9BE] sm:text-base">
              {t.heroDescPrefix}
              <span className="font-medium text-white">{t.heroDescBold}</span>
              {t.heroDescSuffix}
            </p>

            {/* Refined Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PHONE_LINK}
                onClick={() => trackEvent('call_click', 'hero')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#E28F6E] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase shadow-[0_12px_32px_rgba(226,143,110,0.28)] transition hover:bg-[#EEA689]"
              >
                <Phone className="h-4 w-4" />
                <span>{t.callNow}</span>
              </motion.a>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={waUrl(t.waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', 'hero')}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.1] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition hover:border-[#25D366]/65 hover:bg-white/[0.18]"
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
                className="inline-flex items-center gap-2 px-3 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD0C5] uppercase transition hover:text-[#F4C9B6]"
              >
                <span>{t.viewTrips}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-Bleed Continuous Destination Marquee Strip */}
        <div className="relative z-10 w-full border-t border-white/[0.08] bg-[#120D0B]/92 pt-5 pb-7">
          <div className="mb-3.5 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#A6978C] uppercase">
              {t.marqueeLabel}
            </span>
            <span className="hidden text-[10px] tracking-[0.2em] text-[#A6978C] uppercase sm:inline">
              {t.marqueeHint}
            </span>
          </div>

          <div className="w-full overflow-hidden">
            <div className="animate-marquee-slow gap-4 pl-4 sm:gap-5 sm:pl-8">
              {[...JOURNEYS, ...JOURNEYS].map((item, idx) => {
                const isClone = idx >= JOURNEYS.length;
                const jt = t.journeys[item.id];
                return (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    aria-hidden={isClone || undefined}
                    tabIndex={isClone ? -1 : 0}
                    onClick={() => openJourney(item)}
                    className="group relative aspect-[16/10] w-[265px] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#1B1411] text-left transition duration-500 hover:border-[#E28F6E]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] sm:w-[320px]"
                  >
                    <img
                      src={item.img}
                      alt={isClone ? '' : (jt?.title ?? item.title)}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/35" />
                    <div className="pointer-events-none absolute top-0 right-0 h-16 w-20 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.72),transparent_72%)]" />
                    <span className="font-display tabular-nums absolute top-2.5 right-3 text-lg font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                      {item.code}
                    </span>
                    <div className="absolute inset-x-3.5 bottom-3">
                      <div className="text-[10px] font-semibold tracking-[0.18em] text-[#E28F6E] uppercase">
                        {formatCategoryLabel(item)}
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
      <section className="border-y border-[#E28F6E]/15 bg-[#16100D]">
        <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06] md:grid-cols-4 md:divide-y-0">
          {t.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="px-5 py-7 text-center sm:py-9"
            >
              <div className="font-display tabular-nums flex items-center justify-center gap-1.5 text-3xl font-medium text-[#F4C9B6] sm:text-4xl">
                {stat.value.includes('★') ? (
                  <>
                    <span>{stat.value.replace('★', '').trim()}</span>
                    <Star className="h-5 w-5 fill-[#E28F6E] text-[#E28F6E] sm:h-6 sm:w-6" aria-hidden="true" />
                  </>
                ) : (
                  stat.value
                )}
              </div>
              <div className="mt-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#A6978C] uppercase sm:text-[11px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WARM ALABASTER SILK CONTRAST BAND - Organised Trips Gallery */}
      <section
        id="gallery"
        className="bg-[#F6EFE7] py-20 text-[#1C1512] sm:py-28"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Editorial Section Header + Animated Category Underline Tabs */}
          <div className="flex flex-col justify-between gap-8 border-b border-[#1C1512]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#9C2400]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#9C2400] uppercase">
                  {t.galleryEyebrow}
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] font-medium text-[#1C1512] sm:text-5xl lg:text-6xl">
                {t.galleryTitleStart} <em className="text-[#9C2400] italic">{t.galleryTitleAccent}</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5048] sm:text-[15px]">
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
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCat(cat);
                      setShowAll(false);
                    }}
                    className={`relative shrink-0 cursor-pointer px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                      isActive
                        ? 'text-[#1C1512]'
                        : 'text-[#5E5048] hover:text-[#1C1512]'
                    }`}
                  >
                    {t.categories[cat] ?? cat}
                    {isActive && (
                      <motion.span
                        layoutId="galleryActiveTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute right-2 bottom-0 left-2 h-[2px] bg-[#9C2400]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Balanced Editorial Gallery Grid (Card 01 spans full width as horizontal feature -> ZERO empty white void!) */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 lg:gap-7">
            <AnimatePresence mode="popLayout">
              {visibleJourneys.map((trip, idx) => {
                const isHeroFeature = activeCat === 'All' && idx === 0;
                const jt = t.journeys[trip.id];
                const highlights = jt?.highlights ?? trip.highlights;
                const sectionPhotoCount = getGalleryByJourneyId(trip.id)?.photos.length ?? 0;
                return (
                  <motion.article
                    key={trip.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`group relative flex overflow-hidden rounded-2xl border border-[#1C1512]/10 bg-white shadow-[0_6px_28px_rgba(28,21,18,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(28,21,18,0.14)] focus-within:ring-2 focus-within:ring-[#9C2400] ${
                      isHeroFeature
                        ? 'flex-col sm:col-span-2 lg:flex-row xl:col-span-4'
                        : 'flex-col'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openJourney(trip)}
                      aria-label={jt?.title ?? trip.title}
                      className="absolute inset-0 z-10 cursor-pointer"
                    />
                    <div
                      className={`relative overflow-hidden bg-[#EAE0D7] ${
                        isHeroFeature
                          ? 'aspect-[16/10] w-full lg:w-[56%] lg:aspect-auto lg:min-h-[340px]'
                          : 'aspect-[4/3] w-full'
                      }`}
                    >
                      <img
                        src={trip.img}
                        alt={jt?.title ?? trip.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />

                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#1C1512] uppercase shadow-sm">
                        <span className="tabular-nums">{trip.code}</span>
                        <span className="h-1 w-1 rounded-full bg-[#9C2400]" />
                        <span>{formatCategoryLabel(trip)}</span>
                      </div>

                      <div className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#120D0B]/92 px-3 py-1.5 text-[10px] font-semibold tracking-[0.1em] text-[#FAF3EC] shadow-md transition duration-300 group-hover:bg-[#E28F6E] group-hover:text-[#120D0B]">
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="tabular-nums">{sectionPhotoCount}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </div>
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between p-6 ${
                        isHeroFeature ? 'lg:p-10' : 'sm:p-6'
                      }`}
                    >
                      <div>
                        {/* Aligned two-line-safe metadata stack so sibling card titles always sit level */}
                        <div className="flex flex-col gap-1 text-[11px] font-medium tracking-[0.08em] text-[#9C2400] uppercase">
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate">{jt?.route ?? trip.route}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#5E5048]">
                            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{jt?.duration ?? trip.duration}</span>
                          </span>
                        </div>
                        <h3
                          className={`font-display mt-3 font-semibold leading-tight text-[#1C1512] ${
                            isHeroFeature ? 'text-3xl sm:text-4xl' : 'text-2xl'
                          }`}
                        >
                          {jt?.title ?? trip.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#5E5048]">
                          {jt?.caption ?? trip.caption}
                        </p>

                        {highlights.length > 0 && (
                          <div className="mt-4 border-t border-[#1C1512]/8 pt-3.5">
                            <div className="text-[10px] font-semibold tracking-[0.14em] text-[#9C2400] uppercase">
                              {t.placesCovered}
                            </div>
                            <ul
                              className={`mt-2 ${
                                isHeroFeature
                                  ? 'grid gap-x-6 gap-y-2 sm:grid-cols-2'
                                  : 'space-y-1.5'
                              }`}
                            >
                              {highlights.map((stop) => (
                                <li
                                  key={stop}
                                  className="flex items-start gap-2 text-[12px] leading-snug text-[#3B2E28]"
                                >
                                  <Check
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C2400]"
                                    aria-hidden="true"
                                  />
                                  <span>{stop}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#1C1512]/10 pt-4 text-xs font-medium text-[#4F3F38]">
                        <span className="truncate">{jt?.vehicle ?? trip.vehicle}</span>
                        <div className="flex shrink-0 items-center gap-2">
                          {trip.mapsRouteUrl && (
                            <a
                              href={mapsDeviceUrl(trip.mapsRouteUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={ui.aria.openDirectionsFor(jt?.title ?? trip.title)}
                              title={ui.aria.routeDirections}
                              className="relative z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1C1512]/15 bg-[#F6EFE7] text-[#9C2400] transition hover:border-[#9C2400] hover:bg-[#9C2400] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C2400]"
                            >
                              <DirectionsGlyph className="h-4 w-4" />
                            </a>
                          )}
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1512] px-3.5 py-1.5 text-[11px] font-semibold text-[#FAF3EC] transition group-hover:bg-[#9C2400]">
                            <span>{t.viewStopsPhotos}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Animated View More Toggle (clean grammar: "View 3 More Journeys") */}
          {filteredJourneys.length > (activeCat === 'All' ? 5 : 6) && (
            <div className="mt-12 text-center">
              <motion.button
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#1C1512] bg-[#1C1512] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-[#F6EFE7] uppercase shadow-lg transition hover:bg-[#30231E]"
              >
                <span>
                  {showAll
                    ? t.showFewer
                    : t.viewMore(filteredJourneys.length - (activeCat === 'All' ? 5 : 6))}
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

      {/* Scalable Client Trip Moments Vault */}
      <section
        id="moments"
        className="border-t border-white/[0.08] bg-[#16100D] py-20 sm:py-28"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 xl:flex-row xl:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#E28F6E]" />
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.album.eyebrowPrefix} · {totalGalleryCount} {t.album.photosWord}</span>
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl font-medium text-[#FAF3EC] sm:text-5xl">
                {t.album.titleStart} <em className="text-[#E28F6E] italic">{t.album.titleAccent}</em>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A6978C] sm:text-[15px]">
                {t.album.desc}
              </p>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {SECTION_GALLERIES.map((sec) => {
                const active = albumSection === sec.key;
                const count = getGallerySection(sec.key).photos.length;
                return (
                  <button
                    key={sec.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAlbumSection(sec.key)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.1em] uppercase transition ${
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
          </div>

          {/* Compact Single-Row Horizontal Snap Carousel (scales cleanly from 5 to 200+ photos without vertical bloat) */}
          <div className="relative mt-8">
            <div
              ref={albumRailRef}
              onScroll={updateAlbumScrollState}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-5"
            >
              {activeSectionAlbum.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openAlbumPhoto(photo.id)}
                  className="group flex w-[78%] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1C1512] text-left transition hover:border-[#E28F6E]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] sm:w-[46%] md:w-[31.6%] lg:w-[23.6%]"
                >
                  <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#0E0A08]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex-1 px-3.5 py-3">
                    <div className="text-[9px] font-semibold tracking-[0.16em] text-[#E28F6E] uppercase sm:text-[10px]">
                      {photo.categoryLabel}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-xs font-semibold text-white sm:text-[13px]">
                      {photo.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Compact Carousel Controls + Fullscreen Filmstrip Launcher */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollAlbumRail(-1)}
                  disabled={!albumScrollState.left}
                  aria-label={ui.aria.prevPhoto}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#FAF3EC] transition hover:border-[#E28F6E]/60 hover:text-[#E28F6E] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollAlbumRail(1)}
                  disabled={!albumScrollState.right}
                  aria-label={ui.aria.nextPhoto}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#FAF3EC] transition hover:border-[#E28F6E]/60 hover:text-[#E28F6E] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <span className="tabular-nums text-[11px] font-medium tracking-[0.14em] text-[#A6978C] uppercase">
                {t.album.showing(activeSectionAlbum.length, activeSectionAlbum.length)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (activeSectionAlbum.length > 0) {
                  setLightboxState({ photos: activeSectionAlbum, index: 0 });
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#E28F6E]/60"
            >
              <Images className="h-3.5 w-3.5 text-[#E28F6E]" aria-hidden="true" />
              <span>{t.album.openFilmstrip}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Studio Fleet Showcase (Dark Obsidian) */}
      <section
        id="fleet"
        className="border-t border-white/[0.08] bg-[#120D0B] py-24 sm:py-32"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#E28F6E]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#E28F6E] uppercase">
                  {t.fleet.eyebrow}
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl font-medium text-[#FAF3EC] sm:text-5xl">
                {t.fleet.titleStart} <em className="text-[#E28F6E] italic">{t.fleet.titleAccent}</em> {t.fleet.titleEnd}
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
                    aria-pressed={active}
                    onClick={() => setActiveFleetId(fleet.id)}
                    className={`relative cursor-pointer rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                      active
                        ? 'bg-[#E28F6E] text-[#120D0B]'
                        : 'border border-white/15 bg-white/[0.03] text-[#D6C9BE] hover:border-[#E28F6E]/45 hover:text-white'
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
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-10 grid items-center gap-8 overflow-hidden rounded-3xl border border-[#E28F6E]/18 bg-[#19120F] lg:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-7 lg:aspect-[16/10.5]">
                    <img
                      src={activeFleet.image}
                      alt={ft?.label ?? activeFleet.label}
                      className={`h-full w-full object-cover ${
                        activeFleet.id === 'tempo-12' ? 'object-right' : 'object-center'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#19120F]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#19120F]/40" />
                    <span className="absolute top-5 left-5 rounded-full border border-[#E28F6E]/50 bg-black/80 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#F4C9B6] uppercase">
                      {ft?.capacity ?? activeFleet.capacity}
                    </span>
                  </div>

                  <div className="p-7 sm:p-10 lg:col-span-5 lg:p-12">
                    <div className="text-[11px] font-semibold tracking-[0.18em] text-[#E28F6E] uppercase">
                      {ft?.tagline ?? activeFleet.tagline}
                    </div>
                    <h3 className="font-display mt-3 text-3xl font-medium text-[#FAF3EC] sm:text-4xl">
                      {ft?.label ?? activeFleet.label}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#B6A69B] sm:text-[15px]">
                      {ft?.description ?? activeFleet.description}
                    </p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {(ft?.specs ?? activeFleet.specs).map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2.5 text-xs font-medium text-[#E8DDD3]"
                        >
                          <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-[#E28F6E]/45 bg-[#E28F6E]/10 text-[#E28F6E]">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs text-[#B6A69B]">
                      <span className="font-semibold text-[#E28F6E]">{t.fleet.idealForLabel}: </span>
                      {ft?.idealFor ?? activeFleet.idealFor}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={PHONE_LINK}
                        onClick={() => trackEvent('call_click', `fleet_${activeFleet.id}`)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E28F6E] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689]"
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
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </section>

      {/* High-Impact Trust & Reviews Section (Warm Silk Contrast) */}
      <section id="reviews" className="bg-[#F6EFE7] py-20 text-[#1C1512] sm:py-28">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-8 border-b border-[#1C1512]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#9C2400]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#9C2400] uppercase">
                  {t.reviews.eyebrow}
                </span>
              </div>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] font-medium text-[#1C1512] sm:text-5xl">
                {t.reviews.titleStart} <em className="text-[#9C2400] italic">{t.reviews.titleAccent}</em> {t.reviews.titleEnd}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('review_click', 'reviews_badge_listing')}
                className="flex items-center gap-3 rounded-2xl border border-[#1C1512]/12 bg-white px-5 py-3 shadow-sm transition hover:border-[#9C2400]/50"
              >
                <GoogleGlyph className="h-6 w-6" />
                <div>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#C8431B] text-[#C8431B]" />
                    ))}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#5E5048] uppercase">
                    {t.reviews.verifiedGoogle}
                  </div>
                </div>
              </a>

              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('review_click', 'reviews_header_read')}
                className="inline-flex items-center gap-2 rounded-full border border-[#1C1512]/25 bg-white px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#1C1512] uppercase transition hover:border-[#9C2400]"
              >
                <span>{t.reviews.readReviews}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  trackEvent('review_click', 'reviews_header_write');
                  navigate('/review');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#1C1512] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F6EFE7] uppercase transition hover:bg-[#32241F]"
              >
                <Star className="h-3.5 w-3.5 fill-[#E28F6E] text-[#E28F6E]" aria-hidden="true" />
                <span>{t.reviews.writeReview}</span>
              </button>
            </div>
          </div>

          {/* Authentic Proprietor & Lead Driver Trust Feature */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid overflow-hidden rounded-3xl border border-[#1C1512]/10 bg-white shadow-[0_10px_36px_rgba(28,21,18,0.07)] lg:grid-cols-12"
          >
            <div className="relative aspect-[16/14] w-full overflow-hidden bg-[#EAE0D7] sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
              <img
                src="/images/driver-with-van.webp"
                alt={ui.aria.ownerAlt}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#1C1512] uppercase shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>{t.reviews.ownerBadge}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9C2400] uppercase">
                {t.reviews.ownerEyebrow}
              </div>
              <h3 className="font-display mt-2 text-3xl font-medium leading-tight text-[#1C1512] sm:text-4xl">
                {t.reviews.ownerTitleStart} <em className="text-[#9C2400] italic">{t.reviews.ownerTitleAccent}</em> {t.reviews.ownerTitleEnd}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A4C44] sm:text-[15px]">
                {t.reviews.ownerDesc}
              </p>

              {/* Balanced 2x2 grid (zero orphan chip!) */}
              <div className="mt-6 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
                {t.reviews.ownerChips.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1C1512]/10 bg-[#F6EFE7] px-3.5 py-2 text-[11px] font-medium text-[#42332D]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#9C2400]" aria-hidden="true" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={PHONE_LINK}
                  onClick={() => trackEvent('call_click', 'owner_section')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C1512] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F6EFE7] uppercase transition hover:bg-[#32241F]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{t.callNow}</span>
                </a>
                <a
                  href={waUrl(t.waMessages.owner)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'owner_section')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1512]/20 bg-white px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#1C1512] uppercase transition hover:border-[#25D366]"
                >
                  <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
                  <span>{t.whatsapp}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Honest Service Trust Pillars */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TRUST_CARDS[lang].map((card, i) => (
              <motion.article
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-[#1C1512]/10 bg-white p-7 shadow-[0_6px_26px_rgba(28,21,18,0.05)]"
              >
                <div>
                  <span className="rounded-full bg-[#F6EFE7] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#9C2400] uppercase">
                    {card.tag}
                  </span>
                  <h3 className="font-display mt-4 text-2xl leading-snug font-semibold text-[#1C1512]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4C44]">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-[#1C1512]/8 pt-4 text-xs font-medium text-[#42332D]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>{card.meta}</span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Live Google Maps Listing & Review Banner */}
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#1C1512]/12 bg-[#1C1512] p-6 text-[#F6EFE7] sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                <GoogleGlyph className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[10px] font-semibold tracking-[0.18em] text-[#E28F6E] uppercase">
                  {GOOGLE_LIVE_COPY[lang].badge}
                </div>
                <h3 className="font-display mt-1 text-2xl font-medium text-white">
                  {GOOGLE_LIVE_COPY[lang].title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#D6C9BE] sm:text-sm">
                  {GOOGLE_LIVE_COPY[lang].desc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('review_click', 'google_banner_listing')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.06] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition hover:border-[#E28F6E]/60"
              >
                <span>{GOOGLE_LIVE_COPY[lang].readCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  trackEvent('review_click', 'google_banner_write');
                  navigate('/review');
                }}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#E28F6E] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C9B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1512]"
              >
                <Star className="h-3.5 w-3.5 fill-[#120D0B]" aria-hidden="true" />
                <span>{GOOGLE_LIVE_COPY[lang].cta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO FAQ Accordion (Matches FAQPage JSON-LD Schema on /) */}
      <LocalSeoFaq lang={lang} />

      {/* Grand Finale Full-Bleed Atmospheric CTA */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <img
          src="/images/cta-highway.webp"
          alt={ui.aria.ctaHighwayAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120D0B]/80 via-[#120D0B]/60 to-[#120D0B]" />

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E28F6E]/45 bg-black/75 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#F4C9B6] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#E28F6E]" aria-hidden="true" />
            <span>{t.cta.badge}</span>
          </div>

          <h2 className="font-display mt-6 text-4xl leading-[1.06] font-medium text-white sm:text-6xl">
            {t.cta.titleStart} <em className="text-[#F4C9B6] italic">{t.cta.titleAccent}</em>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#DDD0C5] sm:text-base">
            {t.cta.desc}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', 'cta_finale')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#E28F6E] px-8 py-4 text-xs font-bold tracking-[0.14em] text-[#120D0B] uppercase shadow-[0_14px_38px_rgba(226,143,110,0.3)] transition hover:bg-[#EEA689]"
            >
              <Phone className="h-4 w-4" />
              <span>{t.callNow}</span>
            </motion.a>
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={waUrl(t.waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', 'cta_finale')}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.12] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition hover:border-[#25D366]/65 hover:bg-white/[0.2]"
            >
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" />
              <span>{t.whatsapp}</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Refined 4-Column Editorial Footer */}
      <SiteFooter onNavigate={navigate} lang={lang} bottomPaddingClass="pb-24 md:pb-16" />

      {mobileMenuBackdrop}
      {searchModal}
      {backToTopButton}

      {/* Floating Action Dock (auto-hides on Route Atlas, footer, and open mobile menu) */}
      <div
        className={`bottom-safe fixed right-4 left-4 z-40 flex items-center justify-center transition-all duration-300 md:right-6 md:left-auto ${
          hideDock || !showMobileDock || mobileMenuOpen
            ? 'pointer-events-none translate-y-16 opacity-0'
            : 'pointer-events-auto translate-y-0 opacity-100'
        }`}
      >
        <div className="glass-nav flex w-full max-w-sm items-center gap-2 rounded-full border border-[#E28F6E]/35 bg-[#16100D]/92 p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.65)] md:w-auto">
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
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E28F6E] px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689] md:flex-none"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{t.callNow}</span>
          </a>
        </div>
      </div>

      {/* Accessible Fullscreen Gallery Filmstrip Lightbox */}
      <GalleryLightbox
        photos={lightboxState?.photos ?? []}
        activeIndex={lightboxState?.index ?? null}
        onChangeIndex={(next) =>
          setLightboxState((prev) =>
            next === null || !prev ? null : { ...prev, index: next }
          )
        }
        lang={lang}
      />
    </div>
  );
}
