export type CategoryId =
  | 'books' | 'electronics' | 'furniture' | 'dorm' | 'clothing' | 'bikes' | 'housing' | 'other';

export type Condition = 'New' | 'Like new' | 'Good' | 'Fair';

export interface School {
  id: string;
  name: string;
  shortName: string;
  emailDomain: string;
  /** Everything visual on a school page comes from these, so new schools need no design work. */
  colors: { primary: string; onPrimary: string; dark: string };
  photoId: string;
}

export interface Seller {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
}

export interface Listing {
  id: string;
  schoolId: string;
  title: string;
  price: number;
  originalPrice?: number;
  /** Set for rentals, where the price repeats. */
  per?: 'month';
  category: CategoryId;
  /** Housing has no condition. */
  condition?: Condition;
  /** Miles from campus; 0 means on campus. */
  distance: number;
  hoursAgo: number;
  photoId: string;
  seller: Seller;
}
