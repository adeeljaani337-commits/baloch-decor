export type CategoryId =
  | 'seat-covers'
  | 'luxury-seats'
  | 'steering-covers'
  | 'floor-mats'
  | '3d-floor-mats'
  | 'dashboard-covers'
  | 'door-panels'
  | 'roof-liner'
  | 'armrests'
  | 'neck-pillows'
  | 'cushions'
  | 'sunshades'
  | 'led-lights'
  | 'ambient-lights'
  | 'multimedia-systems'
  | 'speakers'
  | 'subwoofers'
  | 'android-panels'
  | 'car-screens'
  | 'car-cameras'
  | 'reverse-cameras'
  | 'car-sensors'
  | 'air-fresheners'
  | 'key-covers'
  | 'number-plate-frames'
  | 'exterior-decor'
  | 'interior-decor'
  | 'car-accessories'
  | 'luxury-vehicle-decor'
  | 'motorcycle-accessories'
  | 'truck-accessories'
  | 'custom-decor';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Custom Order';

export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDetails: string;
  price: number; // in PKR
  category: CategoryId;
  images: string[];
  stockStatus: StockStatus;
  isFeatured: boolean;
  discountPercent?: number;
  specifications?: Record<string, string>;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  image?: string;
  date: string;
  ctaText?: string;
  ctaLink?: string;
  active: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderInquiry {
  id: string;
  customerName?: string;
  customerPhone?: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  notes?: string;
  createdAt: string;
  status: 'Pending' | 'Contacted' | 'Completed';
}

export interface ShopSettings {
  whatsappNumber: string;
  phoneNumber: string;
  shopAddress: string;
  email: string;
  businessHours: string;
}

export type Language = 'en' | 'ur';

export type ActiveTab =
  | 'home'
  | 'products'
  | 'categories'
  | 'about'
  | 'contact'
  | 'announcements'
  | 'cart'
  | 'admin';
