
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Food' | 'Toys' | 'Grooming' | 'Health';
  categorySlug: string;
  rating: number;
  reviews: number;
  data_ai_hint: string;
  slug: string;
};

const slugify = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')      // Replace spaces with hyphens
    .replace(/[^\w\-]+/g, '')  // Remove non-word characters
    .replace(/\-\-+/g, '-');   // Replace multiple hyphens with one


export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Dog Food - Chicken & Rice',
    slug: 'premium-dog-food-chicken-rice',
    description: 'A balanced and nutritious meal for adult dogs, made with real chicken and wholesome rice.',
    price: 1899,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'dog food',
    category: 'Food',
    categorySlug: 'food',
    rating: 4.8,
    reviews: 256,
  },
  {
    id: '2',
    name: 'Interactive Cat Teaser Wand',
    slug: 'interactive-cat-teaser-wand',
    description: 'Engage your cat in hours of fun with this durable and colorful teaser wand.',
    price: 499,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'cat toy',
    category: 'Toys',
    categorySlug: 'toys',
    rating: 4.6,
    reviews: 189,
  },
  {
    id: '3',
    name: 'Organic Pet Shampoo - Lavender',
    slug: 'organic-pet-shampoo-lavender',
    description: 'Gentle and soothing shampoo for a clean and fresh coat. Made with organic ingredients.',
    price: 899,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'pet shampoo',
    category: 'Grooming',
    categorySlug: 'grooming',
    rating: 4.9,
    reviews: 312,
  },
  {
    id: '4',
    name: 'Hip & Joint Supplements for Dogs',
    slug: 'hip-joint-supplements-for-dogs',
    description: 'Support your dog\'s joint health and mobility with these tasty, chewable supplements.',
    price: 1299,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'pet supplements',
    category: 'Health',
    categorySlug: 'health',
    rating: 4.7,
    reviews: 145,
  },
  {
    id: '5',
    name: 'Durable Rubber Chew Bone',
    slug: 'durable-rubber-chew-bone',
    description: 'A nearly indestructible chew bone designed for aggressive chewers. Promotes dental health.',
    price: 699,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'dog toy',
    category: 'Toys',
    categorySlug: 'toys',
    rating: 4.5,
    reviews: 401,
  },
  {
    id: '6',
    name: 'Grain-Free Cat Food - Salmon',
    slug: 'grain-free-cat-food-salmon',
    description: 'Delicious and healthy grain-free recipe with real salmon for cats with sensitive stomachs.',
    price: 2199,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'cat food',
    category: 'Food',
    categorySlug: 'food',
    rating: 4.8,
    reviews: 210,
  },
  {
    id: '7',
    name: 'Pet Grooming Gloves',
    slug: 'pet-grooming-gloves',
    description: 'Easily deshed and massage your pet with these effective grooming gloves.',
    price: 599,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'pet grooming',
    category: 'Grooming',
    categorySlug: 'grooming',
    rating: 4.4,
    reviews: 530,
  },
  {
    id: '8',
    name: 'Calming Chews for Anxious Pets',
    slug: 'calming-chews-for-anxious-pets',
    description: 'Help your pet relax during stressful situations like thunderstorms or travel.',
    price: 1199,
    image: 'https://placehold.co/400x400.png',
    data_ai_hint: 'pet calming',
    category: 'Health',
    categorySlug: 'health',
    rating: 4.6,
    reviews: 98,
  },
];
