import { JOURNEYS } from './siteData';
import type { AlbumPhoto } from '../components/GalleryLightbox';

/**
 * Drop any future client trip photos (.jpg, .jpeg, .png, .webp) into
 * `src/assets/trips/` and Vite will automatically include them in the
 * Client Trip Gallery — zero code edits required!
 *
 * Example filename: `2026-srisailam-family-group.jpg`
 * becomes the card title: "2026 Srisailam Family Group".
 */
const autoImportedTrips = import.meta.glob(
  '../assets/trips/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const formatFilenameTitle = (path: string) => {
  const base = path.split('/').pop() ?? 'Trip Moment';
  return base
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

const AUTO_PHOTOS: AlbumPhoto[] = Object.entries(autoImportedTrips).map(
  ([path, src], idx) => ({
    id: `client-upload-${idx}`,
    src,
    title: formatFilenameTitle(path),
    subtitle: 'Organised Client Trip · Sri Sai Travels Ongole',
    category: 'Client Trips',
  })
);

const FLEET_AND_MOMENT_PHOTOS: AlbumPhoto[] = [
  {
    id: 'moment-van-ghat',
    src: '/images/hero-desktop.jpg',
    title: 'Force Traveller on Nallamala Ghat Road',
    subtitle: 'AP16 TQ 1010 · Srisailam Highway',
    category: 'Our Fleet',
    highlights: ['17-Seater AC Force Traveller', 'Ghat-Road Experienced Driver', 'All-India Permit'],
  },
  {
    id: 'moment-van-front',
    src: '/images/hero-mobile-card.jpg',
    title: 'Sri Sai Travels Flagship Coach',
    subtitle: 'Signature White AC Tempo Traveller',
    category: 'Our Fleet',
    highlights: ['Chilled Roof AC', 'Push-Back Leatherette Seats', 'LED TV & Audio'],
  },
  {
    id: 'moment-owner',
    src: '/images/driver-with-van.jpg',
    title: 'Vasu & Sri Sai Travels Team',
    subtitle: 'Direct Owner Service · Ongole',
    category: 'Our Fleet',
    highlights: ['30+ Years in Ongole', 'Zero Middlemen', 'Family-Safe Journeys'],
  },
  {
    id: 'moment-cabin',
    src: '/images/tempo-interior-pro.jpg',
    title: 'Luxury Two-Tone AC Cabin',
    subtitle: 'Cognac & Cream Reclining Seating',
    category: 'Our Fleet',
    highlights: ['Spotless Sanitized Interior', 'Privacy Window Curtains', 'Overhead Baggage Racks'],
  },
  {
    id: 'moment-highway-dusk',
    src: '/images/cta-highway.jpg',
    title: 'Dawn & Dusk Temple Departures',
    subtitle: '24/7 Ongole Outstation Dispatch',
    category: 'Pilgrimage',
    highlights: ['Punctual Early-Morning Starts', 'Safe Night Highway Drivers'],
  },
];

const JOURNEY_PHOTOS: AlbumPhoto[] = JOURNEYS.map((j) => ({
  id: `journey-${j.id}`,
  src: j.img,
  title: j.title,
  subtitle: `${j.route} · ${j.duration}`,
  category: j.category,
  highlights: j.highlights,
}));

export const ALL_ALBUM_PHOTOS: AlbumPhoto[] = [
  ...AUTO_PHOTOS,
  ...JOURNEY_PHOTOS,
  ...FLEET_AND_MOMENT_PHOTOS,
];

export const ALBUM_FILTERS = [
  'All',
  ...(AUTO_PHOTOS.length > 0 ? ['Client Trips'] : []),
  'Pilgrimage',
  'All-India',
  'Events',
  'Transfers',
  'Our Fleet',
];

