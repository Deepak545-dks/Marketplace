export type ViewMode = 
  | 'marketplace'
  | 'categories'
  | 'merchant_profile'
  | 'service_detail'
  | 'merchant_onboarding'
  | 'merchant_dashboard'
  | 'merchant_schedule'
  | 'customer_account'
  | 'checkout';

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  price: number;
  priceType: 'fixed' | 'hourly' | 'starting';
  currency: string;
  rating: number;
  reviewsCount: number;
  description: string;
  duration: string;
  image: string;
  galleryImages?: string[];
  merchantId: string;
  merchantName: string;
  merchantAvatar: string;
  isVerified: boolean;
  availabilityText: string;
  location: string;
  features?: string[];
}

export interface Merchant {
  id: string;
  name: string;
  legalName?: string;
  logo: string;
  coverImage: string;
  isVerified: boolean;
  rating: number;
  reviewsCount: number;
  location: string;
  category: string;
  description: string;
  phone: string;
  email: string;
  radiusMiles: number;
  operatingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  services: ServiceItem[];
}

export interface Booking {
  id: string;
  customerName: string;
  customerAvatar?: string;
  customerPhone?: string;
  customerInitials: string;
  serviceId: string;
  serviceTitle: string;
  merchantId: string;
  merchantName: string;
  date: string;
  timeSlot: string;
  duration: string;
  amount: number;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  address: string;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  authorInitials: string;
  rating: number;
  date: string;
  comment: string;
  serviceTitle?: string;
}

export interface CartItem {
  service: ServiceItem;
  selectedDate: string;
  selectedTime: string;
  address: string;
  notes?: string;
}

export interface FilterState {
  searchQuery: string;
  minPrice: number | '';
  maxPrice: number | '';
  minRating: number | null;
  availableToday: boolean;
  availableThisWeek: boolean;
  verifiedOnly: boolean;
  sortBy: 'recommended' | 'rating' | 'price_asc' | 'price_desc';
}
