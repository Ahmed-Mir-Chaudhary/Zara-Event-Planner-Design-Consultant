
import { Photo, Service, Product, BlogPost } from './types';

export const PHOTOS: Photo[] = [
  // {
  //   id: '1',
  //   url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000',
  //   category: 'Weddings',
  //   title: 'The Grand Affair',
  //   description: 'Excellence in every detail',
  // },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000',
    category: 'Corporate',
    title: 'Modern Elegance',
    description: 'Corporate sophistication',
  },
  // {
  //   id: '3',
  //   url: 'https://images.unsplash.com/photo-1519225448526-72c6ef4c2547?auto=format&fit=crop&q=80&w=1000',
  //   category: 'Luxury Parties',
  //   title: 'Royal Reception',
  //   description: 'Lavish celebrations',
  // },
  // {
  //   id: '4',
  //   url: 'https://images.unsplash.com/photo-1542038784456-1ea0e93ca370?auto=format&fit=crop&q=80&w=1000',
  //   category: 'Cultural Events',
  //   title: 'Golden Traditions',
  //   description: 'Honoring heritage',
  // },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1000',
    category: 'Private Celebrations',
    title: 'Midnight Gala',
    description: 'Exclusive and intimate',
  },
  // {
  //   id: '6',
  //   url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000',
  //   category: 'Destination Events',
  //   title: 'Skyline Celebration',
  //   description: 'Breathtaking views',
  // },
  // New User Uploaded Images
  {
    id: '7',
    url: '/assets/portfolio/wedding-arch.png',
    category: 'Weddings',
    title: 'White Floral Arch',
    description: 'Elegant stage design with soft lighting',
  },
  {
    id: '8',
    url: '/assets/portfolio/ramadan-setup.png',
    category: 'Cultural Events',
    title: 'Ramadan Celebration',
    description: 'Festive decor with lights and banners',
  },
  {
    id: '9',
    url: '/assets/portfolio/pink-table.png',
    category: 'Luxury Parties',
    title: 'Rose Table Styling',
    description: 'Pink floral runners and gold accents',
  },
  {
    id: '10',
    url: '/assets/portfolio/burgundy-stage.jpg',
    category: 'Weddings', // Or Cultural Events
    title: 'Burgundy Stage Backdrop',
    description: 'Rich velvet drapes and floral arrangements',
  },
  {
    id: '11',
    url: '/assets/portfolio/baby-shower.jpg',
    category: 'Private Celebrations',
    title: 'Welcome Baby Decor',
    description: 'Soft pink drapes and floral archway',
  },
  {
    id: '12',
    url: '/assets/portfolio/colorful-stage.jpg',
    category: 'Cultural Events',
    title: 'Vibrant Mehndi Stage',
    description: 'Colorful drapes and festive lighting',
  },
  {
    id: '13',
    url: '/assets/portfolio/red-rose-stage.jpg',
    category: 'Weddings',
    title: 'Red Rose Gala',
    description: 'Luxurious red floral backdrop with chandeliers',
  },
];

export const SERVICES: Service[] = [
  { id: 's1', title: 'Studio Consultation', price: '$300', description: 'Private design consultation and mood-board creation.' },
  { id: 's2', title: 'Wedding Styling Package', price: 'From $2,500', description: 'Full décor concept, florals, tablescape, lighting, and draping.' },
  { id: 's3', title: 'Corporate Event Design', price: 'From $1,800', description: 'Brand-aligned décor and immersive guest experiences.' },
  { id: 's4', title: 'Destination Events', price: 'Custom Quote', description: 'Designing unforgettable celebrations worldwide.' },
];

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Crystal Candelabras', price: 40, image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600' },
  { id: 'p2', name: 'Floral Arch Installation', price: 300, image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600' },
  { id: 'p3', name: 'Golden Charger Plates', price: 25, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600' },
  { id: 'p4', name: 'Custom Neon Sign', price: 125, image: 'https://images.unsplash.com/photo-1563245372-f21727e5b747?auto=format&fit=crop&q=80&w=600' },
];

export const BLOG_POSTS: BlogPost[] = [
  { id: 'b1', title: 'Luxury Wedding Trends 2026', category: 'Design', date: 'Jan 10, 2026', snippet: 'Design stories and trends for the upcoming year.', image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800' },
  { id: 'b2', title: 'How to Style a Corporate Gala', category: 'Business', date: 'Dec 20, 2025', snippet: 'Tips for creating impactful corporate environments.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800' },
  { id: 'b3', title: 'Behind a Destination Wedding', category: 'Travel', date: 'Nov 18, 2025', snippet: 'A look into planning events across the globe.', image: 'https://images.unsplash.com/photo-1542038784456-1ea0e93ca370?auto=format&fit=crop&q=80&w=800' },
];
