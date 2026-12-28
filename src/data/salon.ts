export const SALON_INFO = {
  name: 'Looks Nx Family Salon',
  tagline: 'Unisex & Family Salon • Goregaon West',
  heroSubtitle: 'Unisex & Family Salon on MG Road, Goregaon West',
  established: '2017',
  rating: '4.3',
  reviewCount: '152+',
  address:
    'Shop No. 293/237, Motilal Nagar No. 2, M.G. Road, Opp Veena Vadini Society, Goregaon (W), Mumbai – 400090',
  phoneDisplay: '+91 88880 28868',
  phoneHref: 'tel:+918888028868',
  whatsappNumber: '918888028868',
  hours: 'Open Daily, 9:00 AM – 11:00 PM',
  hoursShort: '9 AM – 11 PM',
  homeServices: 'Available',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Looks+Nx+Family+Salon+Mahatma+Gandhi+Rd+Goregaon+West+Mumbai',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Looks%20Nx%20Family%20Salon%20Motilal%20Nagar%202%20Goregaon%20West%20Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed',
  generalWhatsAppUrl:
    'https://wa.me/918888028868?text=Hi%20Looks%20Nx%20Family%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.',
} as const;

export function buildServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hi Looks Nx Family Salon, I would like to book ${serviceName}`;
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_CATEGORIES = [
  'All',
  'Hair Care',
  'Skin & Facials',
  'Nails & Spa',
  'Makeup',
  "Men's Care",
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface SalonService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  price: string;
}

export const SERVICES: SalonService[] = [
  {
    id: 'blackhead-removal',
    name: 'Nose Blackhead Removal / Blackhead Removal',
    category: "Men's Care",
    price: '₹330 onwards',
  },
  {
    id: 'loreal-hair-repair-mask',
    name: "L'Oreal Hair Repair Mask (Women)",
    category: 'Hair Care',
    price: '₹550 onwards',
  },
  {
    id: 'keratin-cysteine-treatment',
    name: 'Keratin / Cysteine Treatment',
    category: 'Hair Care',
    price: 'Price on Request',
  },
  {
    id: 'protein-hair-mask',
    name: 'Protein Hair Mask',
    category: 'Hair Care',
    price: 'Price on Request',
  },
  {
    id: 'kids-haircut-styling',
    name: 'Kids Haircut & Hair Styling',
    category: 'Hair Care',
    price: 'Price on Request',
  },
  {
    id: 'matcha-detox-face-ritual',
    name: 'Matcha Detox Face Ritual (Women)',
    category: 'Skin & Facials',
    price: '₹1,350 onwards',
  },
  {
    id: 'cherry-blossom-glow-ritual',
    name: 'Cherry Blossom Glow Face Ritual (Women)',
    category: 'Skin & Facials',
    price: '₹1,400 onwards',
  },
  {
    id: 'rice-water-mochi-ritual',
    name: 'Rice Water Mochi Skin Face Ritual (Women)',
    category: 'Skin & Facials',
    price: '₹1,700 onwards',
  },
  {
    id: 'yuzu-vitamin-glow-ritual',
    name: 'Yuzu Vitamin Glow Face Ritual (Women)',
    category: 'Skin & Facials',
    price: '₹2,000 onwards',
  },
  {
    id: 'crystal-rose-pedicure',
    name: 'Crystal Rose Pedicure (Women)',
    category: 'Nails & Spa',
    price: '₹550 onwards',
  },
  {
    id: 'candle-spa-manicure',
    name: 'Candle Spa Manicure (Women)',
    category: 'Nails & Spa',
    price: '₹750 onwards',
  },
  {
    id: 'luxe-glam-up-makeup',
    name: 'Luxe Glam-Up Makeup (Women) / Bridal Packages',
    category: 'Makeup',
    price: '₹2,500 onwards',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'styling-floor',
    src: '/images/inside-B.jpg',
    alt: 'Spacious styling floor and reclining chairs inside Looks Nx Family Salon',
    caption: 'Spacious Styling Floor & Chairs',
  },
  {
    id: 'interior-waiting',
    src: '/images/inside.png',
    alt: 'Modern interior and comfortable waiting area at Looks Nx Family Salon',
    caption: 'Modern Interior & Comfortable Waiting Area',
  },
  {
    id: 'storefront',
    src: '/images/outside.png',
    alt: 'Looks Nx Family Salon storefront on MG Road, Motilal Nagar No. 2, Goregaon West',
    caption: 'Storefront on MG Road, Motilal Nagar II',
  },
];

export const HIGHLIGHTS = [
  {
    id: 'since-2017',
    title: 'Serving Since 2017',
    detail: 'Trusted neighbourhood care in Goregaon West',
  },
  {
    id: 'family-friendly',
    title: 'Unisex & Family Friendly',
    detail: 'Dedicated styling for women, men, and kids',
  },
  {
    id: 'home-services',
    title: 'Home Services Available',
    detail: 'Convenient salon visits at your doorstep',
  },
  {
    id: 'open-daily',
    title: 'Open Daily 9 AM – 11 PM',
    detail: 'Flexible morning to late-evening appointments',
  },
] as const;
