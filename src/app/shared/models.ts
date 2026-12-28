/* ===== TYPES used across the app ===== */
export interface Product {
  id: number;
  name: string;
  category: string;
  wearCategory: 'Daily Wear' | 'Festive Wear' | 'Party Wear';
  fabric: string;
  price: number;
  oldPrice: number;
  img: string;
  rating: number;
  badge: string;
  sizes: string[];
  description?: string[];
  size?: string;
}

export type OutfitSelectionType = 'main' | 'additional';

export interface VisitSelection {
  selectionId: number;
  type: OutfitSelectionType;
  product: Product;
}

export interface Review {
  name: string;
  city: string;
  rating: number;
  text: string;
  product: string;
  date?: string;   // optional: shown in Customer Love popup when present
  image?: string;  // optional: customer photo, initials are shown when absent
}

export interface BookingForm {
  name: string;
  phone: string;
  address: string;
  date: string;
  slot: string;
  city: string;
  agree: boolean;
}

export interface BookingRecord {
  booking: BookingForm;
  items: Product[];
  mainItems: Product[];
  additionalItems: Product[];
  selections: VisitSelection[];
  bookingId: string;
  timestamp: string;
  status: 'PENDING CONFIRMATION';
}
