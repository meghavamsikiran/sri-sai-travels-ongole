import { Mail } from 'lucide-react';
import {
  EMAIL_DISPLAY,
  EMAIL_LINK,
  FACEBOOK_URL,
  GOOGLE_MAPS_PLACE_URL,
  GOOGLE_REVIEW_URL,
  INSTAGRAM_URL,
  MAPS_COORDS_URL,
  PHONE_DISPLAY,
  PHONE_LINK,
} from '../data/siteData';
import type { Lang } from '../data/translations';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
  lang: Lang;
  bottomPaddingClass?: string;
}

const CURRENT_YEAR = new Date().getFullYear();

export function SiteFooter({
  onNavigate,
  lang,
  bottomPaddingClass = 'pb-12',
}: SiteFooterProps) {
  const f = UI_COPY[lang].footer;
  const aria = UI_COPY[lang].aria;
  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className={`border-t border-[#E28F6E]/15 bg-[#0D0908] px-6 pt-16 sm:px-10 lg:px-12 ${bottomPaddingClass}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.15fr_1.15fr]">
        {/* Column 1: Brand & Social */}
        <div>
          <a
            href="/"
            onClick={go('/')}
            className="inline-flex items-center gap-3.5 text-left"
          >
            <img
              src="/images/logo.webp"
              alt={f.brandName}
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 rounded-full border border-[#E28F6E]/50 object-cover"
            />
            <div>
              <div className="text-sm font-semibold tracking-[0.16em] text-[#FAF3EC] uppercase">
                {f.brandName}
              </div>
              <div className="mt-0.5 text-[10px] font-medium tracking-[0.2em] text-[#E28F6E] uppercase">
                {f.brandSub}
              </div>
            </div>
          </a>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#A6978C]">
            {f.tagline}
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={aria.facebook}
              title={aria.facebook}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D6C9BE] transition hover:border-[#E28F6E] hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={aria.instagram}
              title={aria.instagram}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D6C9BE] transition hover:border-[#E28F6E] hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
              </svg>
            </a>
            <a
              href={MAPS_COORDS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={aria.googleMaps}
              title={aria.googleMaps}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D6C9BE] transition hover:border-[#E28F6E] hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
            </a>
            <a
              href={EMAIL_LINK}
              aria-label={aria.email}
              title={aria.email}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D6C9BE] transition hover:border-[#E28F6E] hover:bg-[#E28F6E]/15 hover:text-[#F4C9B6]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
            {f.quickLinks}
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-[#D6C9BE]">
            <li><a href="/" onClick={go('/')} className="transition hover:text-[#F4C9B6]">{f.home}</a></li>
            <li><a href="/about" onClick={go('/about')} className="transition hover:text-[#F4C9B6]">{f.aboutCompany}</a></li>
            <li><a href="/services" onClick={go('/services')} className="transition hover:text-[#F4C9B6]">{f.services}</a></li>
            <li><a href="/gallery" onClick={go('/gallery')} className="transition hover:text-[#F4C9B6]">{f.gallery}</a></li>
            <li><a href="/contact" onClick={go('/contact')} className="transition hover:text-[#F4C9B6]">{f.contactUs}</a></li>
            <li><a href="/book" onClick={go('/book')} className="text-[#E28F6E] transition hover:text-[#F4C9B6]">{UI_COPY[lang].nav.bookNow}</a></li>
          </ul>
        </div>

        {/* Column 3: Popular Routes */}
        <div>
          <h3 className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
            {f.popularRoutes}
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-[#D6C9BE]">
            <li><a href="/srisailam-tempo-traveller-ongole" onClick={go('/srisailam-tempo-traveller-ongole')} className="transition hover:text-[#F4C9B6]">{f.routeSrisailam}</a></li>
            <li><a href="/tirupati-tempo-traveller-ongole" onClick={go('/tirupati-tempo-traveller-ongole')} className="transition hover:text-[#F4C9B6]">{f.routeTirupati}</a></li>
            <li><a href="/vijayawada-hyderabad-car-tempo-ongole" onClick={go('/vijayawada-hyderabad-car-tempo-ongole')} className="transition hover:text-[#F4C9B6]">{f.routeVjaHyd}</a></li>
            <li><a href="/all-india-tempo-traveller-ongole" onClick={go('/all-india-tempo-traveller-ongole')} className="transition hover:text-[#F4C9B6]">{f.routeAllIndia}</a></li>
          </ul>
        </div>

        {/* Column 4: Direct Desk */}
        <div>
          <h3 className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
            {f.directDesk}
          </h3>
          <div className="mt-4 space-y-2 text-xs text-[#A6978C]">
            <p>{f.address}</p>
            <p>{f.hours}</p>
            <a
              href={PHONE_LINK}
              onClick={() => trackEvent('call_click', 'footer')}
              className="block pt-1 text-sm font-semibold tracking-wide text-[#F4C9B6] hover:underline"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={EMAIL_LINK}
              className="block text-xs text-[#D6C9BE] transition hover:text-[#E28F6E] hover:underline"
            >
              {EMAIL_DISPLAY}
            </a>
            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('review_click', 'footer_listing')}
                className="inline-block text-[#D6C9BE] transition hover:text-[#E28F6E]"
              >
                {f.readReviews}
              </a>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('review_click', 'footer_write')}
                className="inline-block text-[#D6C9BE] transition hover:text-[#E28F6E]"
              >
                {f.writeReview}
              </a>
            </div>
          </div>
          <a
            href="/book"
            onClick={go('/book')}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#E28F6E] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689]"
          >
            {f.bookNow}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/[0.08] pt-6 text-[11px] text-[#A09084] sm:flex-row">
        <span>© {CURRENT_YEAR} {f.copyright}</span>
        <span>{f.proprietor}</span>
      </div>
    </footer>
  );
}
