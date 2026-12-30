export type CategoryId =
  | 'books' | 'electronics' | 'furniture' | 'dorm' | 'clothing' | 'bikes' | 'housing' | 'other';

export type Condition = 'New' | 'Like new' | 'Good' | 'Fair';

export interface School {
  id: string;
  name: string;
  shortName: string;
  emailDomain: string;
  /** Which pennant color the site gives this college. These are site colors, not official ones. */
  pennant: number;
}

export interface Seller {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
}

export interface Listing {
  id: string;
  /** Set from the seller's verified email, never chosen by hand. */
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
