import { MenuItem, Table, VibeQuestion } from '../types';

export const SEASONAL_MENU: MenuItem[] = [
  {
    id: 'm1',
    name: 'Aeroheart Nitro Mist',
    description: 'Cold brew infused with sweet orange blossom water, cascade hops aroma, topped with a cloud of light vanilla salted foam.',
    price: 6.5,
    category: 'specialties',
    tags: ['Signature', 'Cold', 'Floral'],
    temperature: 'iced',
    caffeine: 'high',
    imagePlaceholderColor: 'bg-amber-100/40 text-amber-800'
  },
  {
    id: 'm2',
    name: 'Lavender Altitude Latte',
    description: 'Double espresso pulled with organic lavender buds, steamed with velvety oat milk, and finished with a dusting of blue cornflower petals.',
    price: 6.0,
    category: 'specialties',
    tags: ['Aromatic', 'Smooth', 'Best Seller'],
    temperature: 'both',
    caffeine: 'medium',
    imagePlaceholderColor: 'bg-purple-100/40 text-purple-800'
  },
  {
    id: 'm3',
    name: 'Whispering Peach Pour-Over',
    description: 'Single-origin Ethiopian Gesha with highly delicate peach, jasmine, and sparkling white tea flavor notes. Hand-brewed with exact vacuum-pressure settings.',
    price: 7.5,
    category: 'brews',
    tags: ['Single Origin', 'Delicate', 'Craft'],
    temperature: 'both',
    caffeine: 'medium',
    imagePlaceholderColor: 'bg-orange-100/40 text-orange-800'
  },
  {
    id: 'm4',
    name: 'Jetstream Espresso Tonic',
    description: 'Our signature bold espresso rested over chilled premium elderflower tonic, a squeeze of fresh key lime, and a rosemary sprig.',
    price: 5.75,
    category: 'brews',
    tags: ['Sparkling', 'Refreshing', 'Acidic'],
    temperature: 'iced',
    caffeine: 'high',
    imagePlaceholderColor: 'bg-emerald-100/40 text-emerald-800'
  },
  {
    id: 'm5',
    name: 'Cloud Nine Soufflé Pancake',
    description: 'Whisper-light, airy Japanese soufflé pancakes dusted with maple sugar and served with caramelized organic local peaches.',
    price: 14.0,
    category: 'patisserie',
    tags: ['Warm', 'Light', 'Sweet'],
    temperature: 'hot',
    caffeine: 'none',
    imagePlaceholderColor: 'bg-yellow-100/40 text-yellow-800'
  },
  {
    id: 'm6',
    name: 'Almond Apricot Croissant-Amour',
    description: 'Flaky 81-layer butter croissant filled with velvet sweet almond frangipane and fresh organic apricot compote.',
    price: 5.5,
    category: 'patisserie',
    tags: ['Flaky', 'Buttery', 'Fruity'],
    temperature: 'both',
    caffeine: 'none',
    imagePlaceholderColor: 'bg-amber-100/30 text-amber-900'
  },
  {
    id: 'm7',
    name: 'Wild Salmon & Avocado Air-Toast',
    description: 'Poached free-range egg over cold-smoked wild sockeye salmon, avocado foam, shaved radishes, and local microgreens on slow-fermented seed toast.',
    price: 16.5,
    category: 'plates',
    tags: ['Savoury', 'Protein', 'Fresh'],
    temperature: 'hot',
    caffeine: 'none',
    imagePlaceholderColor: 'bg-pink-100/40 text-pink-800'
  },
  {
    id: 'm8',
    name: 'Truffle & Forest Mushroom Cocotte',
    description: 'Creamy slow-baked eggs in cocotte with black truffle paste, wild chanterelle mushrooms, and charred rosemary flatbread.',
    price: 15.0,
    category: 'plates',
    tags: ['Rich', 'Earthy', 'Chef’s Special'],
    temperature: 'hot',
    caffeine: 'none',
    imagePlaceholderColor: 'bg-stone-100/50 text-stone-800'
  }
];

export const CAFE_TABLES: Table[] = [
  {
    id: 't1',
    name: 'Table 1: Window Booth',
    type: 'window-booth',
    capacity: 2,
    description: 'Plush leather booth overlooking the bustling street side, perfect for writing or reading.',
    isAvailable: true,
    position: { x: 15, y: 25 }
  },
  {
    id: 't2',
    name: 'Table 2: Window Booth',
    type: 'window-booth',
    capacity: 4,
    description: 'Spacious window cabin booth bathed in soft daylight. Perfect for conversational coffee.',
    isAvailable: true,
    position: { x: 15, y: 55 }
  },
  {
    id: 't3',
    name: 'Table 3: The Aviator Terrace',
    type: 'terrace',
    capacity: 2,
    description: 'Outdoor open-air terrace table shaded by olive trees, offering crisp breezes.',
    isAvailable: true,
    position: { x: 50, y: 15 }
  },
  {
    id: 't4',
    name: 'Table 4: The Aviator Terrace',
    type: 'terrace',
    capacity: 4,
    description: 'Large terrace table with an unobstructed view of the sky, featuring warm overhead heaters.',
    isAvailable: true,
    position: { x: 80, y: 15 }
  },
  {
    id: 't5',
    name: 'Table 5: Cozy Hearth Corner',
    type: 'cozy-corner',
    capacity: 2,
    description: 'Nestled next to our modern water-vapor fireplace and bookshelf. Silent and inspiring.',
    isAvailable: true,
    position: { x: 82, y: 50 }
  },
  {
    id: 't6',
    name: 'Table 6: Cozy Hearth Corner',
    type: 'cozy-corner',
    capacity: 6,
    description: 'The master round-table for larger dinner groups, surrounded by soft custom textiles.',
    isAvailable: true,
    position: { x: 82, y: 80 }
  },
  {
    id: 't7',
    name: 'Bar Seat: Jetstream 01',
    type: 'bar-counter',
    capacity: 1,
    description: 'Premium stool at the central brew-bar with a direct view of our slow pour-over baristas.',
    isAvailable: true,
    position: { x: 45, y: 58 }
  },
  {
    id: 't8',
    name: 'Bar Seat: Jetstream 02',
    type: 'bar-counter',
    capacity: 1,
    description: 'Premium stool at the main brew-bar. Enjoy conversations with our expert roasters.',
    isAvailable: true,
    position: { x: 55, y: 58 }
  },
  {
    id: 't9',
    name: 'Bar Seat: Jetstream 03',
    type: 'bar-counter',
    capacity: 1,
    description: 'Premium stool at the central brew-bar, ideal for tasting rare batch flights.',
    isAvailable: true,
    position: { x: 65, y: 58 }
  }
];

export const VIBE_QUIZ: VibeQuestion[] = [
  {
    id: 1,
    text: 'What kind of atmosphere are you seeking right now?',
    options: [
      { text: 'Bright daylight, watching the world drift by', value: 'window-booth', icon: 'Compass' },
      { text: 'A fresh outdoor breeze and wide open horizons', value: 'terrace', icon: 'Sun' },
      { text: 'Quiet sanctuary, soft hum of a crackling fire', value: 'cozy-corner', icon: 'Flame' },
      { text: 'Observing details, fine craft, and chatty roasters', value: 'bar-counter', icon: 'Coffee' }
    ]
  },
  {
    id: 2,
    text: 'Choose your desired sensory altitude:',
    options: [
      { text: 'Crisp & Effervescent (refreshing, citrusy, sparkling)', value: 'effervescent', icon: 'Sparkles' },
      { text: 'High Focus & Precision (rich single-source espresso)', value: 'focused', icon: 'Target' },
      { text: 'Soft & Calming (cream-clouds, lavender, floral honey)', value: 'calm', icon: 'Wind' },
      { text: 'Warm Comfort (savouries, buttery crumbs, hearth aroma)', value: 'comfort', icon: 'Heart' }
    ]
  },
  {
    id: 3,
    text: 'What is your current level of caffeine flight path?',
    options: [
      { text: 'Full Jetstream (I need strong, clean focus fuel)', value: 'high', icon: 'Zap' },
      { text: 'Glider Mode (balanced, light sensory aromatic energy)', value: 'medium', icon: 'Feather' },
      { text: 'Total Floating Hover (decaf or comforting herbal/pastry vibe)', value: 'none', icon: 'Cloud' }
    ]
  }
];
