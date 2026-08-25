import {
  Home,
  KeyRound,
  TrendingUp,
  ClipboardList,
  MapPin,
  MessageSquare,
  HeartHandshake,
} from 'lucide-react';

export type Service = {
  icon: typeof Home;
  title: string;
  description: string;
  points: string[];
};

export type Property = {
  id: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  tag?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

export type Stat = {
  value: string;
  label: string;
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Properties', href: '#properties' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const REALTOR = {
  name: 'Alex Morgan',
  title: 'Real Estate Professional',
  intro:
    'With over a decade guiding families and investors through the Canadian housing market, Alex brings a calm, data-driven approach to every transaction. Whether you are searching for your first home, selling a long-time residence, or building a portfolio, you receive personal attention from first viewing to final signature.',
  portrait:
    'https://images.pexels.com/photos/12311567/pexels-photo-12311567.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
  email: 'hello@alexmorgan.demo',
  phone: '+1 (555) 010-0000',
};

export const STATS: Stat[] = [
  { value: '320+', label: 'Properties Sold' },
  { value: '12', label: 'Years of Experience' },
  { value: '480+', label: 'Happy Clients' },
];

export const PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Glasswood Residence',
    price: '$2,450,000',
    location: 'Yaletown, Vancouver, BC',
    beds: 4,
    baths: 3,
    sqft: 2840,
    image:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Featured',
  },
  {
    id: 'p2',
    title: 'Maple Crest Estate',
    price: '$1,895,000',
    location: 'Shaughnessy, Vancouver, BC',
    beds: 5,
    baths: 4,
    sqft: 3620,
    image:
      'https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'New',
  },
  {
    id: 'p3',
    title: 'Harborline Penthouse',
    price: '$3,120,000',
    location: 'Coal Harbour, Vancouver, BC',
    beds: 3,
    baths: 3,
    sqft: 2150,
    image:
      'https://images.pexels.com/photos/31737859/pexels-photo-31737859.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Luxury',
  },
  {
    id: 'p4',
    title: 'Cedar Hollow Cottage',
    price: '$1,275,000',
    location: 'Whistler, BC',
    beds: 3,
    baths: 2,
    sqft: 1840,
    image:
      'https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'p5',
    title: 'Lakeside Modern Villa',
    price: '$2,780,000',
    location: 'Kelowna, BC',
    beds: 4,
    baths: 4,
    sqft: 3110,
    image:
      'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tag: 'Waterfront',
  },
  {
    id: 'p6',
    title: 'Terrace Hill House',
    price: '$1,540,000',
    location: 'North Vancouver, BC',
    beds: 4,
    baths: 3,
    sqft: 2460,
    image:
      'https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const SERVICES: Service[] = [
  {
    icon: Home,
    title: 'Buying a Home',
    description:
      'From shortlisting neighbourhoods to negotiating the best price, I guide you through every step of finding and securing the right home.',
    points: ['Tailored property search', 'Negotiation support', 'Closing coordination'],
  },
  {
    icon: KeyRound,
    title: 'Selling Your Property',
    description:
      'A strategic marketing plan and precise pricing position your home to sell faster and for more, with a smooth process from listing to keys-in-hand.',
    points: ['Market valuation', 'Professional staging & media', 'Targeted buyer outreach'],
  },
  {
    icon: TrendingUp,
    title: 'Investment Properties',
    description:
      'Build a resilient portfolio with data-backed analysis of cash flow, appreciation, and emerging neighbourhoods across the region.',
    points: ['ROI & cash-flow analysis', 'Neighbourhood trends', 'Portfolio planning'],
  },
  {
    icon: ClipboardList,
    title: 'Property Consultation',
    description:
      'Not ready to buy or sell yet? Get clarity on timing, financing, and market direction with a one-on-one consultation tailored to your goals.',
    points: ['Market read & timing', 'Financing options', 'Roadmap planning'],
  },
];

export const WHY_WORK = [
  {
    icon: MapPin,
    title: 'Local Market Knowledge',
    description:
      'Deep, on-the-ground insight into Greater Vancouver and BC neighbourhoods — pricing trends, schools, and future development.',
  },
  {
    icon: TrendingUp,
    title: 'Personalized Strategy',
    description:
      'Every client gets a plan built around their goals, timeline, and budget — never a one-size-fits-all template.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    description:
      'Clear, honest updates at every stage. You always know where things stand and what happens next.',
  },
  {
    icon: HeartHandshake,
    title: 'Dedicated Support',
    description:
      'Direct access to me throughout the process — and well after closing, for anything that comes up.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Jordan Avery',
    role: 'Home Buyer, Vancouver',
    quote:
      'Alex made our first purchase feel calm and clear. We never felt rushed and always knew what was happening. Found a home we love at a price we were comfortable with.',
    rating: 5,
    avatar:
      'https://images.pexels.com/photos/6102841/pexels-photo-6102841.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
  {
    name: 'Priya Sharma',
    role: 'Home Seller, North Vancouver',
    quote:
      'The marketing was stunning and the pricing strategy was spot on. We had multiple offers within a week and closed above asking. Professional from start to finish.',
    rating: 5,
    avatar:
      'https://images.pexels.com/photos/38197025/pexels-photo-38197025.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
  {
    name: 'Marcus Lee',
    role: 'Investor, Kelowna',
    quote:
      'As an out-of-town investor, I rely on a realtor I can trust. Alex’s analysis is thorough and honest — even when it means not buying. My portfolio is stronger because of it.',
    rating: 5,
    avatar:
      'https://images.pexels.com/photos/11579595/pexels-photo-11579595.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  },
];

export const CONTACT_INFO = {
  email: REALTOR.email,
  phone: REALTOR.phone,
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
  region: 'Greater Vancouver & BC',
};

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'X', href: '#' },
];


