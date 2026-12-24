import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Phone, Search, X } from 'lucide-react';
import { PHONE_LINK } from '../data/siteData';
import { COPY, LANG_OPTIONS, type Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';

interface ServiceItem {
  label: string;
  slug?: string;
  section?: string;
  fleetId?: string;
  journeyId?: number;
}

interface ServiceGroup {
  region: string;
  href: string;
  items: ServiceItem[];
}

interface SiteHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  pathname: string;
  scrolled?: boolean;
  onNavigate: (path: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onSelectFleet?: (fleetId: string) => void;
  onOpenJourney?: (journeyId: number) => void;
  onOpenSearch: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

export function SiteHeader({
  lang,
  onChangeLang,
  pathname,
  scrolled = true,
  onNavigate,
  onScrollToSection,
  onSelectFleet,
  onOpenJourney,
  onOpenSearch,
  mobileMenuOpen,
  setMobileMenuOpen,
}: SiteHeaderProps) {
  const t = COPY[lang];
  const ui = UI_COPY[lang];
  const isHome = pathname === '/';

  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const serviceGroups: ServiceGroup[] = [
    {
      region: ui.nav.regions.ongole,
      href: '/services',
      items: [
        { label: ui.nav.items.tempo12, section: 'fleet', fleetId: 'tempo-12' },
        { label: ui.nav.items.cars, section: 'fleet', fleetId: 'cars' },
        { label: ui.nav.items.airport, journeyId: 7 },
        { label: ui.nav.items.wedding, journeyId: 10 },
      ],
    },
    {
      region: ui.nav.regions.ap,
      href: '/srisailam-tempo-traveller-ongole',
      items: [
        { label: ui.nav.items.srisailam, slug: '/srisailam-tempo-traveller-ongole' },
        { label: ui.nav.items.tirupati, slug: '/tirupati-tempo-traveller-ongole' },
        { label: ui.nav.items.vijayawada, slug: '/vijayawada-hyderabad-car-tempo-ongole' },
        { label: ui.nav.items.godavari, journeyId: 4 },
      ],
    },
    {
      region: ui.nav.regions.tg,
      href: '/vijayawada-hyderabad-car-tempo-ongole',
      items: [
        { label: ui.nav.items.hyderabad, slug: '/vijayawada-hyderabad-car-tempo-ongole' },
      ],
    },
    {
      region: ui.nav.regions.tn,
      href: '/all-india-tempo-traveller-ongole',
      items: [
        { label: ui.nav.items.arunachalam, journeyId: 5 },
        { label: ui.nav.items.southTn, journeyId: 5 },
        { label: ui.nav.items.pondicherry, journeyId: 9 },
      ],
    },
    {
      region: ui.nav.regions.kaKl,
      href: '/all-india-tempo-traveller-ongole',
      items: [
        { label: ui.nav.items.bengaluru, journeyId: 8 },
        { label: ui.nav.items.kerala, journeyId: 6 },
      ],
    },
    {
      region: ui.nav.regions.india,
      href: '/all-india-tempo-traveller-ongole',
      items: [
        { label: ui.nav.items.permits, slug: '/all-india-tempo-traveller-ongole' },
        { label: ui.nav.items.custom, slug: '/book' },
      ],
    },
  ];

  const closeMenus = () => {
    setServicesOpen(false);
    setActiveRegion(null);
    setMobileServicesOpen(false);
  };

  const handleLangChange = (next: Lang) => {
    closeMenus();
    onChangeLang(next);
  };

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setActiveRegion(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setActiveRegion(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [servicesOpen]);

  const handleGo = (path: string) => {
    closeMenus();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const handleServiceItem = (item: ServiceItem) => {
    closeMenus();
    setMobileMenuOpen(false);
    if (item.fleetId && onSelectFleet) {
      onSelectFleet(item.fleetId);
    }
    if (item.journeyId && onOpenJourney) {
      onOpenJourney(item.journeyId);
    } else if (item.slug) {
      onNavigate(item.slug);
    } else if (item.section) {
      onScrollToSection(item.section);
    }
  };

  const homeAnchorLinks: [string, string][] = [
    [t.nav.journeys, 'gallery'],
    [t.nav.fleet, 'fleet'],
    [t.nav.howItWorks, 'experience'],
    [t.nav.reviews, 'reviews'],
  ];

  const subPageLinks: [string, string][] = [
    [ui.nav.home, '/'],
    [ui.nav.about, '/about'],
    [ui.nav.gallery, '/gallery'],
    [ui.nav.contact, '/contact'],
  ];

  return (
    <header
      className={`gpu-layer fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || !isHome || mobileMenuOpen
          ? 'border-b border-white/[0.1] bg-[#120D0B] shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#120D0B]/85 via-[#120D0B]/40 to-transparent'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2 px-3.5 py-3 sm:px-6 lg:px-8 xl:px-12">
        {/* Consistent Brand Mark across all pages */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (isHome) {
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              handleGo('/');
            }
          }}
          className="group flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E28F6E]/60 p-[2px] transition group-hover:border-[#F4C9B6] sm:h-10 sm:w-10">
            <img
              src="/images/logo.webp"
              alt=""
              width={40}
              height={40}
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[12px] font-semibold tracking-[0.1em] text-[#FAF3EC] uppercase sm:text-[13px] xl:text-sm xl:tracking-[0.14em]">
              {t.brandName}
            </div>
            <div className="truncate text-[9px] font-medium tracking-[0.14em] text-[#E28F6E] uppercase sm:text-[10px] xl:tracking-[0.2em]">
              <span className="xl:hidden">{t.brandSubShort}</span>
              <span className="hidden xl:inline">{t.brandSub}</span>
            </div>
          </div>
        </a>

        {/* Desktop Nav (tuned spacing so 1024px never overflows!) */}
        <nav
          aria-label={ui.aria.primaryNav}
          className="hidden items-center gap-3.5 text-[10.5px] font-medium tracking-[0.12em] text-[#D6C9BE] uppercase lg:flex xl:gap-6 xl:text-[11px] xl:tracking-[0.16em]"
        >
          {isHome
            ? homeAnchorLinks.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection(id);
                  }}
                  className="relative whitespace-nowrap py-1 transition hover:text-[#F4C9B6] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#E28F6E] after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {label}
                </a>
              ))
            : subPageLinks.map(([label, path]) => (
                <a
                  key={path}
                  href={path}
                  aria-current={pathname === path ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleGo(path);
                  }}
                  className={`relative whitespace-nowrap py-1 transition hover:text-[#F4C9B6] ${
                    pathname === path ? 'text-[#E28F6E]' : ''
                  }`}
                >
                  {label}
                </a>
              ))}

          {/* Click/Touch/Keyboard-Accessible Services Nested Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => {
              setServicesOpen(false);
              setActiveRegion(null);
            }}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={servicesOpen}
              aria-current={pathname === '/services' ? 'page' : undefined}
              className={`relative flex cursor-pointer items-center gap-1 whitespace-nowrap py-1 uppercase transition hover:text-[#F4C9B6] ${
                pathname === '/services' || servicesOpen ? 'text-[#E28F6E]' : ''
              }`}
            >
              <span>{ui.nav.services}</span>
              <span
                aria-hidden="true"
                className={`text-[#E28F6E] transition-transform duration-200 ${
                  servicesOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>

            <div
              role="menu"
              aria-hidden={!servicesOpen}
              className={`absolute top-full left-0 z-50 w-56 pt-2 transition-all duration-150 ${
                servicesOpen
                  ? 'pointer-events-auto visible opacity-100'
                  : 'pointer-events-none invisible opacity-0'
              }`}
            >
              <div className="rounded-xl border border-[#E28F6E]/25 bg-[#16100D] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)]">
                <a
                  href="/services"
                  role="menuitem"
                  tabIndex={servicesOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleGo('/services');
                  }}
                  className="mb-1 flex items-center justify-between rounded-lg border-b border-white/[0.08] px-3 py-2 text-[11px] font-semibold tracking-[0.06em] text-[#F4C9B6] normal-case transition hover:bg-[#E28F6E]/15"
                >
                  <span>{ui.nav.services}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E28F6E]" />
                </a>

                {serviceGroups.map((group) => {
                  const subOpen = activeRegion === group.region;
                  return (
                    <div
                      key={group.region}
                      className="relative"
                      onMouseEnter={() => setActiveRegion(group.region)}
                      onFocus={() => setActiveRegion(group.region)}
                    >
                      <a
                        href={group.href}
                        role="menuitem"
                        aria-haspopup="menu"
                        aria-expanded={subOpen}
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={(e) => {
                          e.preventDefault();
                          handleGo(group.href);
                        }}
                        className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-[11px] font-medium tracking-[0.04em] normal-case transition ${
                          subOpen
                            ? 'bg-[#E28F6E]/15 text-[#F4C9B6]'
                            : 'text-[#EAE0D7] hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6]'
                        }`}
                      >
                        <span>{group.region}</span>
                        <span aria-hidden="true" className="text-[#E28F6E]">
                          +
                        </span>
                      </a>

                      {/* Open LEFT from the right-aligned menu so it NEVER clips off the viewport at 1024px! */}
                      <div
                        role="menu"
                        aria-hidden={!(servicesOpen && subOpen)}
                        className={`absolute top-0 left-full z-50 w-72 pl-1.5 transition-all duration-150 ${
                          servicesOpen && subOpen
                            ? 'pointer-events-auto visible opacity-100'
                            : 'pointer-events-none invisible opacity-0'
                        }`}
                      >
                        <div className="rounded-xl border border-[#E28F6E]/25 bg-[#16100D] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.88)]">
                          {group.items.map((item) => (
                            <a
                              key={item.label}
                              role="menuitem"
                              tabIndex={servicesOpen && subOpen ? 0 : -1}
                              href={item.slug ?? (item.journeyId ? '/#gallery' : `/#${item.section}`)}
                              onClick={(e) => {
                                e.preventDefault();
                                handleServiceItem(item);
                              }}
                              className="block rounded-lg px-3 py-2 text-[11px] font-medium tracking-[0.04em] text-[#EAE0D7] normal-case transition hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6]"
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <a
            href="/book"
            aria-current={pathname === '/book' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleGo('/book');
            }}
            className="relative whitespace-nowrap py-1 text-[#E28F6E] transition hover:text-[#F4C9B6] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#E28F6E] after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            {ui.nav.bookNow}
          </a>
          <a
            href="/review"
            onClick={(e) => {
              e.preventDefault();
              handleGo('/review');
            }}
            className="relative whitespace-nowrap py-1 text-[#D6C9BE] transition hover:text-[#FAF3EC] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#E28F6E] after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            {ui.nav.rateUs}
          </a>
        </nav>

        {/* Right Controls: Search + Language Pill + Call CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              closeMenus();
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            aria-label={ui.search.openLabel}
            title={ui.search.openLabel}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-[#FAF3EC] transition hover:border-[#E28F6E]/70 hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Short codes on md..xl so 1024px fits comfortably; full native names on xl+ */}
          <div
            className="hidden items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5 md:flex"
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
                onClick={() => handleLangChange(opt.code)}
                className={`cursor-pointer rounded-full px-2 py-1 text-[10px] font-semibold transition xl:px-2.5 ${
                  lang === opt.code
                    ? 'bg-[#E28F6E] text-[#120D0B]'
                    : 'text-[#D6C9BE] hover:text-white'
                }`}
              >
                <span className="xl:hidden">{opt.short}</span>
                <span className="hidden xl:inline">{opt.label}</span>
              </button>
            ))}
          </div>

          <a
            href={PHONE_LINK}
            onClick={() => trackEvent('call_click', isHome ? 'navbar' : `navbar_${pathname.slice(1) || 'page'}`)}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E28F6E]/70 bg-[#E28F6E] px-3 py-2 text-[10px] font-bold tracking-[0.1em] text-[#120D0B] uppercase transition hover:bg-[#EEA689] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C9B6] sm:px-4 sm:py-2 sm:text-[10.5px] xl:px-5 xl:py-2.5 xl:text-[11px] xl:tracking-[0.14em]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{t.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition hover:border-[#E28F6E]/70 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E] lg:hidden"
            aria-label={ui.aria.toggleMenu}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation (Consistent on ALL pages including mobile Services accordion!) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-64px)] overflow-y-auto border-t border-white/10 bg-[#120D0B] lg:hidden"
          >
            <div className="flex flex-col px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#EAE0D7] uppercase">
              {/* Mobile Language Switcher */}
              <div
                className="mb-2 flex items-center gap-2 border-b border-white/[0.08] py-3"
                role="group"
                aria-label={ui.aria.chooseLanguage}
              >
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    lang={opt.code}
                    aria-pressed={lang === opt.code}
                    onClick={() => handleLangChange(opt.code)}
                    className={`flex-1 cursor-pointer rounded-full py-2 text-xs font-semibold normal-case transition ${
                      lang === opt.code
                        ? 'bg-[#E28F6E] text-[#120D0B]'
                        : 'border border-white/15 bg-white/[0.04] text-[#D6C9BE]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {isHome
                ? [
                    [t.nav.journeys, 'gallery'],
                    [t.nav.fleet, 'fleet'],
                    [t.nav.album, 'moments'],
                    [t.nav.howItWorks, 'experience'],
                    [t.nav.reviews, 'reviews'],
                  ].map(([label, id]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onScrollToSection(id)}
                      className="flex w-full cursor-pointer items-center justify-between border-b border-white/[0.07] py-3.5 text-left transition active:bg-white/[0.05] hover:text-[#E28F6E]"
                    >
                      <span>{label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#E28F6E]/70" />
                    </button>
                  ))
                : [
                    [ui.nav.home, '/'],
                    [ui.nav.about, '/about'],
                    [ui.nav.gallery, '/gallery'],
                    [ui.nav.contact, '/contact'],
                  ].map(([label, path]) => (
                    <button
                      key={path}
                      type="button"
                      aria-current={pathname === path ? 'page' : undefined}
                      onClick={() => handleGo(path)}
                      className={`flex w-full cursor-pointer items-center justify-between border-b border-white/[0.07] py-3.5 text-left transition active:bg-white/[0.05] hover:text-[#E28F6E] ${
                        pathname === path ? 'text-[#E28F6E]' : ''
                      }`}
                    >
                      <span>{label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#E28F6E]/70" />
                    </button>
                  ))}

              {/* Expandable Mobile Services Submenu */}
              <div className="border-b border-white/[0.07]">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left transition active:bg-white/[0.05] hover:text-[#E28F6E]"
                >
                  <span>{ui.nav.services}</span>
                  <span
                    aria-hidden="true"
                    className={`text-sm text-[#E28F6E] transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pb-2"
                    >
                      <button
                        type="button"
                        onClick={() => handleGo('/services')}
                        className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[11px] font-semibold text-[#F4C9B6] normal-case hover:bg-white/[0.05]"
                      >
                        {ui.nav.services} →
                      </button>
                      {serviceGroups.map((group) => (
                        <div key={group.region} className="mt-1.5 pl-3">
                          <div className="py-1 text-[10px] font-semibold tracking-[0.14em] text-[#E28F6E] uppercase">
                            {group.region}
                          </div>
                          {group.items.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => handleServiceItem(item)}
                              className="block w-full cursor-pointer py-1.5 text-left text-[11px] font-normal text-[#D6C9BE] normal-case hover:text-white"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {isHome && (
                <div className="grid grid-cols-3 gap-2 border-b border-white/[0.07] py-3">
                  {(
                    [
                      [ui.nav.about, '/about'],
                      [ui.nav.gallery, '/gallery'],
                      [ui.nav.contact, '/contact'],
                    ] as [string, string][]
                  ).map(([label, path]) => (
                    <button
                      key={path}
                      type="button"
                      onClick={() => handleGo(path)}
                      className="cursor-pointer rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2 text-center text-[10px] font-medium text-[#D6C9BE] hover:border-[#E28F6E]/40 hover:text-white"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => handleGo('/book')}
                className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left font-semibold text-[#E28F6E] transition active:bg-white/[0.05] hover:text-[#F4C9B6]"
              >
                <span>{ui.nav.bookNow}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E28F6E]" />
              </button>
              <button
                type="button"
                onClick={() => handleGo('/review')}
                className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-[#FAF3EC] transition active:bg-white/[0.05] hover:text-[#E28F6E]"
              >
                <span>{ui.nav.rateUs}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E28F6E]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
