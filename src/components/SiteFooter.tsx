interface SiteFooterProps {
  onNavigate: (path: string) => void;
  bottomPaddingClass?: string;
}

const GOOGLE_REVIEW_URL = 'https://g.page/r/CYo-sNavqnu4EBM/review';
const FACEBOOK_URL = 'https://www.facebook.com/share/1EHuekWWnj/';
const INSTAGRAM_URL =
  'https://www.instagram.com/srisaitravelsongole?utm_source=qr&avpt=MTlkd2NzZmc3d3RiOQ==';
const MAPS_URL = 'https://maps.google.com/?q=15.492883,80.047844';
const CURRENT_YEAR = new Date().getFullYear();

export function SiteFooter({
  onNavigate,
  bottomPaddingClass = 'pb-12',
}: SiteFooterProps) {
  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className={`border-t border-[#D4AF6A]/15 bg-[#080705] px-6 pt-16 sm:px-10 lg:px-12 ${bottomPaddingClass}`}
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
              alt="Sri Sai Travels"
              className="h-12 w-12 rounded-full border border-[#D4AF6A]/50 object-cover"
            />
            <div>
              <div className="text-sm font-semibold tracking-[0.16em] text-[#F6F2EB] uppercase">
                Sri Sai Travels
              </div>
              <div className="mt-0.5 text-[10px] font-medium tracking-[0.2em] text-[#D4AF6A] uppercase">
                Ongole · 30+ Years
              </div>
            </div>
          </a>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#9E9589]">
            Trusted 12+1 Seater AC Force Tempo Travellers &amp; chauffeur-driven AC cars for
            pilgrimage, family, wedding &amp; All-India journeys.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sri Sai Travels on Facebook"
              title="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#CFC7BA] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sri Sai Travels on Instagram"
              title="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#CFC7BA] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
              </svg>
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sri Sai Travels on Google Maps"
              title="Google Maps"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#CFC7BA] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 hover:text-[#F3DFB3]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-[10px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-[#CFC7BA]">
            <li><a href="/" onClick={go('/')} className="transition hover:text-[#F3DFB3]">Home</a></li>
            <li><a href="/about" onClick={go('/about')} className="transition hover:text-[#F3DFB3]">About Company</a></li>
            <li><a href="/services" onClick={go('/services')} className="transition hover:text-[#F3DFB3]">Services</a></li>
            <li><a href="/gallery" onClick={go('/gallery')} className="transition hover:text-[#F3DFB3]">Gallery</a></li>
            <li><a href="/contact" onClick={go('/contact')} className="transition hover:text-[#F3DFB3]">Contact Us</a></li>
          </ul>
        </div>

        {/* Column 3: Popular Routes */}
        <div>
          <h3 className="text-[10px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
            Popular Routes
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs text-[#CFC7BA]">
            <li><a href="/srisailam-tempo-traveller-ongole" onClick={go('/srisailam-tempo-traveller-ongole')} className="transition hover:text-[#F3DFB3]">Srisailam &amp; Mahanandi</a></li>
            <li><a href="/tirupati-tempo-traveller-ongole" onClick={go('/tirupati-tempo-traveller-ongole')} className="transition hover:text-[#F3DFB3]">Tirupati &amp; Kanipakam</a></li>
            <li><a href="/vijayawada-hyderabad-car-tempo-ongole" onClick={go('/vijayawada-hyderabad-car-tempo-ongole')} className="transition hover:text-[#F3DFB3]">Vijayawada, HYD &amp; Airport</a></li>
            <li><a href="/all-india-tempo-traveller-ongole" onClick={go('/all-india-tempo-traveller-ongole')} className="transition hover:text-[#F3DFB3]">Arunachalam &amp; All-India</a></li>
          </ul>
        </div>

        {/* Column 4: Direct Desk */}
        <div>
          <h3 className="text-[10px] font-semibold tracking-[0.22em] text-[#D4AF6A] uppercase">
            Direct Desk
          </h3>
          <div className="mt-4 space-y-2 text-xs text-[#9E9589]">
            <p>Ongole, Prakasam District, Andhra Pradesh</p>
            <p>Open 24 Hours · 7 Days</p>
            <a
              href="tel:+919492549639"
              className="block pt-1 text-sm font-semibold tracking-wide text-[#F3DFB3] hover:underline"
            >
              +91 94925 49639
            </a>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#CFC7BA] transition hover:text-[#D4AF6A]"
            >
              Google Reviews ↗
            </a>
          </div>
          <a
            href="/book"
            onClick={go('/book')}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#D4AF6A] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E5C687]"
          >
            Book Now →
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/[0.07] pt-6 text-[11px] text-[#787065] sm:flex-row">
        <span>© {CURRENT_YEAR} Sri Sai Travels, Ongole. All rights reserved.</span>
        <span>Proprietor: Vasu · Direct Owner Service</span>
      </div>
    </footer>
  );
}
