import { Product, Review } from './models';

/* ===== STATIC DATA: edit products, reviews, steps here ===== */

/* ===== HOMEPAGE STATISTICS (single place to edit) =====
   Figures are the ones given in the original project brief
   (4.9 rating / 500+ customers / 1000+ home visits / 200+ designs).
   Update these to your real numbers any time. */
export const SITE_STATS = {
  rating: '4.9',
  ratingNote: '500+ Happy Customers',
  homeVisits: '1000+',
  designs: '200+',
};

/* ===== CUSTOMER LOVE POPUP: real content to connect later =====
   Leave empty until real photos / highlights exist; the popup shows a clean empty state.
   Photos: { src: 'assets/images/visits/xyz.jpg', alt: 'Short description' }  */
export const HOME_VISIT_PHOTOS: { src: string; alt: string }[] = [];
export const HOME_VISIT_HIGHLIGHTS: string[] = [];

/* Owner contact: ALL booking WhatsApp messages go to this number ONLY (country code + number, no +) */
export const OWNER_WHATSAPP = '919769551565';
export const OWNER_PHONE_DISPLAY = '+91 97695 51565';

export const CATEGORIES = ['All', 'Daily Wear', 'Festive Wear', 'Party Wear'];
export const SLOTS = ['10 AM - 12 PM', '12 PM - 2 PM', '2 PM - 4 PM', '4 PM - 6 PM', '6 PM - 8 PM'];
export const CITIES = ['Thane', 'Mulund', 'Dombivli', 'Kalyan', 'Mumbai', 'Other'];

export const STEPS = [
  { icon: '👗', title: 'Select on Website', text: 'Select  outfits of your choice from the collection and add them to your Visit Bag.' },
  { icon: '🏠', title: 'Book Home Visit Slot', text: 'Choose your convenient date and time slot. We will come to your home with the outfits.' },
  { icon: '✨', title: 'Try at Home and Buy', text: 'Try at home, check the fabric. Buy only what you like. We will take the rest back.' },
];

export const BENEFITS = [
  { icon: '🏠', title: 'Home Trial', text: 'Boutique experience at your home' },
  { icon: '💳', title: 'No Advance Payment', text: 'Try first, then pay' },
  { icon: '🤝', title: 'No Pressure Buying', text: 'If you do not like it, we take it back, no force' },
  { icon: '⏰', title: 'Time Saving', text: 'No traffic, no crowd, no parking hassle' },
];

const U = (id: string) => `https://images.unsplash.com/${id}?w=600&q=80`;

export const PRODUCTS: Product[] = [
  { id: 1,  name: 'Royal Maroon Embroidered Suit', category: 'Suit',       wearCategory: 'Festive Wear', fabric: 'Georgette',     price: 2499,  oldPrice: 3999,  img: U('photo-1583391733956-3750e0ff4e8b'), rating: 4.8, badge: 'BESTSELLER', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 2,  name: 'Pastel Pink Chiffon Saree',     category: 'Saree',      wearCategory: 'Daily Wear',   fabric: 'Chiffon',       price: 3299,  oldPrice: 0,     img: U('photo-1610030469983-98e550d6193c'), rating: 4.7, badge: 'NEW',        sizes: ['S', 'M', 'L', 'XL'] },
  { id: 3,  name: 'Designer Bridal Lehenga',       category: 'Lehenga',    wearCategory: 'Party Wear',   fabric: 'Silk',          price: 12999, oldPrice: 17999, img: U('photo-1594463750939-ebb28c3f7f75'), rating: 4.9, badge: 'BESTSELLER', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 4,  name: 'Elegant Daily Wear Kurti Set',  category: 'Kurti',      wearCategory: 'Daily Wear',   fabric: 'Cotton',        price: 1299,  oldPrice: 1799,  img: U('photo-1617627143750-d86bc21e42bb'), rating: 4.5, badge: '',           sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 5,  name: 'Golden Party Wear Suit',        category: 'Suit',       wearCategory: 'Party Wear',   fabric: 'Velvet',        price: 3499,  oldPrice: 0,     img: U('photo-1595777457583-95e059d581b8'), rating: 4.6, badge: 'NEW',        sizes: ['S', 'M', 'L', 'XL'] },
  { id: 6,  name: 'Red Banarasi Silk Saree',       category: 'Saree',      wearCategory: 'Festive Wear', fabric: 'Banarasi Silk', price: 5499,  oldPrice: 7499,  img: U('photo-1610189844817-4d1e7c4d8b4f'), rating: 4.9, badge: 'BESTSELLER', sizes: ['M', 'L', 'XL'] },
  { id: 7,  name: 'Floral Co-ord Set',             category: 'Co-ord Set', wearCategory: 'Daily Wear',   fabric: 'Crepe',         price: 1899,  oldPrice: 2499,  img: U('photo-1583496661160-fb5886a0aaaa'), rating: 4.4, badge: 'NEW',        sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 8,  name: 'Emerald Anarkali Suit',         category: 'Suit',       wearCategory: 'Festive Wear', fabric: 'Silk Blend',    price: 4299,  oldPrice: 5499,  img: U('photo-1585487000160-6ebcfceb0d03'), rating: 4.7, badge: '',           sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 9,  name: 'Mirror Work Festive Lehenga',   category: 'Lehenga',    wearCategory: 'Festive Wear', fabric: 'Net',           price: 8999,  oldPrice: 11999, img: U('photo-1609357605129-26f69add5d6e'), rating: 4.8, badge: '',           sizes: ['S', 'M', 'L', 'XL'] },
  { id: 10, name: 'Printed Straight Kurti',        category: 'Kurti',      wearCategory: 'Daily Wear',   fabric: 'Rayon',         price: 999,   oldPrice: 1499,  img: U('photo-1612336307429-8a898d10e223'), rating: 4.3, badge: '',           sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 11, name: 'Ivory Linen Co-ord Set',        category: 'Co-ord Set', wearCategory: 'Daily Wear',   fabric: 'Linen',         price: 2199,  oldPrice: 0,     img: U('photo-1566174053879-31528523f8ae'), rating: 4.5, badge: 'NEW',        sizes: ['S', 'M', 'L', 'XL'] },
  { id: 12, name: 'Organza Designer Saree',        category: 'Saree',      wearCategory: 'Party Wear',   fabric: 'Organza',       price: 4799,  oldPrice: 6299,  img: U('photo-1617627143233-aaa9b4bf4a4e'), rating: 4.6, badge: 'BESTSELLER', sizes: ['M', 'L', 'XL'] },
  { id: 13, name: 'Elegant Gajji Silk Rayon Kaftan Suit', category: 'Suit', wearCategory: 'Festive Wear', fabric: 'Gajji Silk Rayon', price: 1599, oldPrice: 0, img: 'assets/images/elegant-gajji-silk-rayon-kaftan.jpeg', rating: 0, badge: 'NEW', sizes: ['S', 'M', 'L', 'XL', 'XXL'], description: ['Gajji Silk Rayon Embroidered Kaftan', 'Approx. 49-inch Length', 'Gajji Silk Rayon Pants with Work', 'Beautiful Lawn Printed Dupatta.'] },
];

/* NOTE: these 3 reviews are the sample text from the original brief. Replace with real
   customer reviews; optional fields: date: '12 Nov 2026', image: 'assets/images/customers/x.jpg' */
export const REVIEWS: Review[] = [
  { name: 'Priya Sharma', city: 'Thane',    rating: 5, text: 'Very good experience. The team came on time, I tried everything at home with my mother and bought two suits. No pressure at all!', product: 'Royal Maroon Embroidered Suit' },
  { name: 'Neha Patil',   city: 'Mulund',   rating: 5, text: 'With two small kids, going to the market is impossible. The fabric quality was exactly as shown. Loved the saree collection.', product: 'Red Banarasi Silk Saree' },
  { name: 'Sana Khan',    city: 'Dombivli', rating: 4, text: 'Amazing concept! I tried six outfits, kept three and they took the rest back happily. Payment by UPI was easy.', product: 'Designer Bridal Lehenga' },
];
