// Sample content for the design preview. The Python API will replace this file.
import type { CategoryId, Listing, School, Seller } from './types';

export const categories: { id: CategoryId; label: string; icon: CategoryIcon }[] = [
  { id: 'books', label: 'Books & notes', icon: 'book-outline' },
  { id: 'electronics', label: 'Electronics', icon: 'laptop-outline' },
  { id: 'furniture', label: 'Furniture', icon: 'bed-outline' },
  { id: 'dorm', label: 'Dorm essentials', icon: 'bulb-outline' },
  { id: 'clothing', label: 'Clothing', icon: 'shirt-outline' },
  { id: 'bikes', label: 'Bikes & scooters', icon: 'bicycle-outline' },
  { id: 'housing', label: 'Roommates', icon: 'home-outline' },
  { id: 'other', label: 'Other', icon: 'musical-notes-outline' },
];
export type CategoryIcon =
  | 'book-outline' | 'laptop-outline' | 'bed-outline' | 'bulb-outline'
  | 'shirt-outline' | 'bicycle-outline' | 'home-outline' | 'musical-notes-outline';

export const school: School = {
  id: 'uri',
  name: 'University of Rhode Island',
  shortName: 'URI',
  emailDomain: 'uri.edu',
  colors: { primary: '#7DBBEE', onPrimary: '#0B2545', dark: '#0B2545' },
  photoId: '1623631484725-fef26b75b402',
};

const s = (id: string, name: string, rating: number, reviewCount: number): Seller => ({ id, name, rating, reviewCount });
const maya = s('maya', 'Maya R.', 4.9, 28);
const jordan = s('jordan', 'Jordan T.', 4.8, 17);
const sam = s('sam', 'Sam O.', 5, 12);
const priya = s('priya', 'Priya K.', 4.9, 26);
const leo = s('leo', 'Leo M.', 4.6, 9);
const nina = s('nina', 'Nina C.', 4.7, 14);

const item = (l: Omit<Listing, 'schoolId'>): Listing => ({ ...l, schoolId: 'uri' });

export const listings: Listing[] = [
  item({ id: '1', title: 'MacBook Pro 13-inch, charger included', price: 550, originalPrice: 700, category: 'electronics', condition: 'Good', distance: 0, hoursAgo: 1, photoId: '1625297671662-f073f2a91528', seller: priya }),
  item({ id: '2', title: 'Room in 3-bed house, one roommate wanted', price: 725, per: 'month', category: 'housing', distance: 4, hoursAgo: 3, photoId: '1781249144056-ec397e444dfa', seller: nina }),
  item({ id: '3', title: 'Ergonomic desk chair, adjustable arms', price: 85, originalPrice: 160, category: 'furniture', condition: 'Good', distance: 1.5, hoursAgo: 5, photoId: '1688578735352-9a6f2ac3b70a', seller: jordan }),
  item({ id: '4', title: 'Design and business textbooks, set of 6', price: 75, originalPrice: 120, category: 'books', condition: 'Like new', distance: 0, hoursAgo: 8, photoId: '1512820790803-83ca734da794', seller: maya }),
  item({ id: '5', title: 'City bike with lights, just tuned up', price: 180, originalPrice: 300, category: 'bikes', condition: 'Good', distance: 0.5, hoursAgo: 14, photoId: '1617737626502-0204079df693', seller: leo }),
  item({ id: '6', title: 'Mini fridge, fits under a lofted bed', price: 80, originalPrice: 120, category: 'dorm', condition: 'Like new', distance: 0, hoursAgo: 20, photoId: '1540961403310-79825242906e', seller: sam }),
  item({ id: '7', title: 'Wireless noise-cancelling headphones', price: 120, originalPrice: 220, category: 'electronics', condition: 'Like new', distance: 0, hoursAgo: 26, photoId: '1618366712010-f4ae9c647dcb', seller: priya }),
  item({ id: '8', title: 'Green velvet couch, you pick up', price: 140, originalPrice: 380, category: 'furniture', condition: 'Fair', distance: 6, hoursAgo: 40, photoId: '1590251024078-8a6d9f90b02d', seller: nina }),
  item({ id: '9', title: 'Quilted puffer jacket, size M', price: 45, originalPrice: 110, category: 'clothing', condition: 'Good', distance: 0, hoursAgo: 52, photoId: '1706765779494-2705542ebe74', seller: maya }),
  item({ id: '10', title: 'Acoustic guitar, new strings', price: 95, category: 'other', condition: 'Good', distance: 2, hoursAgo: 75, photoId: '1558098329-a11cff621064', seller: leo }),
  item({ id: '11', title: 'Calculator for intro stats and accounting', price: 8, category: 'books', condition: 'Good', distance: 0, hoursAgo: 98, photoId: '1611125832047-1d7ad1e8e48f', seller: sam }),
  item({ id: '12', title: 'Folding electric scooter', price: 260, originalPrice: 450, category: 'bikes', condition: 'Good', distance: 1, hoursAgo: 120, photoId: '1597260491619-bab87197869f', seller: jordan }),
  item({ id: '13', title: '27-inch gaming monitor, 144 Hz', price: 150, originalPrice: 270, category: 'electronics', condition: 'Like new', distance: 3, hoursAgo: 190, photoId: '1547658718-1cdaa0852790', seller: leo }),
  item({ id: '14', title: 'Adjustable desk lamp', price: 15, category: 'dorm', condition: 'New', distance: 0, hoursAgo: 260, photoId: '1519219788971-8d9797e0928e', seller: jordan }),
  item({ id: '15', title: 'Dining table with green chairs', price: 130, originalPrice: 290, category: 'furniture', condition: 'Good', distance: 9, hoursAgo: 410, photoId: '1761123141836-3b3221dac3e5', seller: nina }),
  item({ id: '16', title: 'Oversized peach sweatshirt, size L', price: 18, originalPrice: 40, category: 'clothing', condition: 'Like new', distance: 0, hoursAgo: 800, photoId: '1680948127771-72b62a77df88', seller: maya }),
];
