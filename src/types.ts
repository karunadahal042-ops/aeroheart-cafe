export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'brews' | 'specialties' | 'patisserie' | 'plates';
  tags: string[];
  organic?: boolean;
  temperature: 'hot' | 'iced' | 'both';
  caffeine: 'high' | 'medium' | 'none';
  imagePlaceholderColor: string; // Minimalist color block for a clean card design
}

export type TableType = 'window-booth' | 'terrace' | 'cozy-corner' | 'bar-counter';

export interface Table {
  id: string;
  name: string;
  type: TableType;
  capacity: number;
  description: string;
  isAvailable: boolean;
  position: { x: number; y: number }; // Relative position on the floor map
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  guestsCount: number;
  tableId: string;
  specialRequests?: string;
  createdAt: string;
}

export interface VibeQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    value: string;
    icon: string;
  }[];
}
