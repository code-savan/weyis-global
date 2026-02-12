
import { Product, BlogPost } from './types';

export const WHATSAPP_NUMBER = '2348039786807';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const LOGO_URL = 'https://i.postimg.cc/901Sgjvd/IMG-20250720-WA0042.jpg';

const SHARED_BENEFITS = [
  'Release stored fat',
  'Eliminate toxins and bloating',
  'Regulate appetite',
  'Improve digestion and energy'
];

const PRICE = 42500;
const OLD_PRICE = 44225;

export const PRODUCTS: Product[] = [
  // DRINKS
  { id: 'aloe-vera-gel', name: 'Aloe Vera Gel', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Drinks', foreverUrl: '' },
  { id: 'aloe-berry-nectar', name: 'Aloe Berry Nectar', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Drinks', foreverUrl: '' },
  { id: 'bits-n-peaches', name: "Bits n' Peaches", price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Drinks', foreverUrl: '' },
  { id: 'forever-freedom', name: 'Forever Freedom', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Drinks', foreverUrl: '' },
  
  // BEE PRODUCTS
  { id: 'bee-pollen', name: 'Bee Pollen', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Bee Products', foreverUrl: '' },
  { id: 'bee-propolis', name: 'Bee Propolis', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Bee Products', foreverUrl: '' },
  { id: 'royal-jelly', name: 'Royal Jelly', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Bee Products', foreverUrl: '' },
  { id: 'bee-honey', name: 'Bee Honey', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Bee Products', foreverUrl: '' },
  
  // SUPPLEMENTS & WEIGHT
  { id: 'garcinia', name: 'Garcinia', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'forever-fiber', name: 'Forever Fiber', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'ultra-lite-vanilla', name: 'Ultra Lite Vanilla', price: PRICE, oldPrice: OLD_PRICE, description: 'Vanilla', benefits: SHARED_BENEFITS, image: '', category: 'Weight Management', foreverUrl: '' },
  { id: 'ultra-lite-chocolate', name: 'Ultra Lite Chocolate', price: PRICE, oldPrice: OLD_PRICE, description: 'Chocolate', benefits: SHARED_BENEFITS, image: '', category: 'Weight Management', foreverUrl: '' },
  { id: 'clean-9-vanilla', name: 'Clean 9 Vanilla', price: PRICE, oldPrice: OLD_PRICE, description: 'Vanilla', benefits: SHARED_BENEFITS, image: '', category: 'Weight Management', foreverUrl: '' },
  { id: 'fast-break', name: 'Fast Break', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  
  // SKINCARE & PERSONAL CARE
  { id: 'aloe-lips', name: 'Aloe Lips', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Personal Care', foreverUrl: '' },
  { id: 'aloe-first', name: 'Aloe First', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'propolis-creme', name: 'Propolis Creme', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'aloe-vera-gelly', name: 'Aloe Vera Gelly', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'r3-factor', name: 'R3 Factor', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'aftershave', name: "Gentlemen's Aftershave", price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Personal Care', foreverUrl: '' },
  { id: 'msm-gel', name: 'MSM Gel', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'aloe-scrub', name: 'Aloe Scrub', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'avocado-soap', name: 'Avocado Soap', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Personal Care', foreverUrl: '' },
  { id: 'moisturizing-cream', name: 'Deep Moisturizing Cream', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'hand-sanitizer', name: 'Hand Sanitizer', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Personal Care', foreverUrl: '' },
  { id: 'malosi', name: 'Malosi', price: PRICE, oldPrice: OLD_PRICE, description: 'Perfume', benefits: SHARED_BENEFITS, image: '', category: 'Fragrance', foreverUrl: '' },
  { id: 'jojoba-conditioner', name: 'Aloe - Jojoba Conditioner', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Haircare', foreverUrl: '' },
  
  // MORE SUPPLEMENTS
  { id: 'nature-min', name: 'Nature Min', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'garlic-thyme', name: 'Garlic Thyme', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'fields-of-greens', name: 'Fields of Greens', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'garcinia-plus', name: 'Garcinia Plus', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'lycium-plus', name: 'Lycium Plus', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'b12', name: 'B12', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'calcium', name: 'Calcium', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'multi-maca', name: 'Multi Maca', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'active-ha', name: 'Active HA', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'vitolize-men', name: 'Vitolize Men', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'artic-sea', name: 'Artic Sea', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'forever-daily', name: 'Forever Daily', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'ivision', name: 'IVision', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  { id: 'absorbent-d', name: 'Absorbent D', price: PRICE, oldPrice: OLD_PRICE, description: 'Vanilla', benefits: SHARED_BENEFITS, image: '', category: 'Supplements', foreverUrl: '' },
  
  // TARGETED SKINCARE (SONYA & OTHERS)
  { id: 'restoring-cream', name: 'Restoring Cream', price: PRICE, oldPrice: OLD_PRICE, description: 'Chocolate', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'eye-creme', name: 'Awakening Eye Creme', price: PRICE, oldPrice: OLD_PRICE, description: 'Vanilla', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'illuminating-gel', name: 'Sonya Illuminating Gel', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'refining-mask', name: 'Refining Gel Mask', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'sonya-kit', name: 'Sonya Skincare Kit', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'activator', name: 'Activator', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'gel-cleanser', name: 'Logic Aloe Gel Cleanser', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera & Peach', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'aloe-essence', name: 'Balancing Aloe Essence', price: PRICE, oldPrice: OLD_PRICE, description: 'Stabilized aloe vera gel', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' },
  { id: 'gel-moisturizer', name: 'Soothing Gel Moisturizer', price: PRICE, oldPrice: OLD_PRICE, description: 'Aloe Vera, Cranberry & Apple', benefits: SHARED_BENEFITS, image: '', category: 'Skincare', foreverUrl: '' }
];

export const TESTIMONIALS = [
  { name: 'Sarah O.', text: 'The C9 program completely reset my energy levels. I feel lighter and my skin is glowing!', role: 'Verified Buyer' },
  { name: 'Emeka A.', text: 'The Aloe Vera Gel has been a game changer for my digestion. Highly recommend.', role: 'Fitness Coach' },
  { name: 'Blessing W.', text: 'Joined the Glow Up group and the support was incredible. The meal plan is so easy to follow.', role: 'Working Mom' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Power of Aloe Vera in Your Daily Routine',
    excerpt: 'Discover why aloe vera is the cornerstone of modern wellness and how to incorporate it.',
    date: 'Oct 12, 2024',
    image: 'https://picsum.photos/seed/blog1/800/400',
    category: 'Education'
  },
  {
    id: '2',
    title: '5 Tips for Better Digestive Health',
    excerpt: 'Simple habits that can transform your gut health and overall energy levels.',
    date: 'Oct 15, 2024',
    image: 'https://picsum.photos/seed/blog2/800/400',
    category: 'Health Tips'
  }
];
