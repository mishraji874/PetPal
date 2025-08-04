
// This script is used to seed the database with initial product data.
// To run this script, execute `node seed.js` in your terminal.
// Make sure you have your .env.local file set up with your MONGODB_URI.

const mongoose = require('mongoose');

// dotenv is not needed here as Next.js automatically loads .env.local
// when running scripts via `npm run`. If you run this script directly
// with `node seed.js`, you'll need to handle env variables.
// For simplicity, we'll assume it's run in an env where MONGODB_URI is set.

const ProductSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  data_ai_hint: { type: String },
  category: { type: String, required: true, enum: ['Food', 'Toys', 'Grooming', 'Health'] },
  categorySlug: { type: String, required: true },
  rating: { type: Number, required: true },
  reviews: { type: Number, required: true },
});

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const products = [
  {
    id: '1',
    name: 'Premium Dog Food - Chicken & Rice',
    slug: 'premium-dog-food-chicken-rice',
    description: 'A balanced and nutritious meal for adult dogs, made with real chicken and wholesome rice.',
    price: 1899,
    image: 'https://placehold.co/400x400',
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
    image: 'https://placehold.co/400x400',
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
    image: 'https://placehold.co/400x400',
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
    description: "Support your dog's joint health and mobility with these tasty, chewable supplements.",
    price: 1299,
    image: 'https://placehold.co/400x400',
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
    image: 'https://placehold.co/400x400',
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
    image: 'https://placehold.co/400x400',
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
    image: 'https://placehold.co/400x400',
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
    image: 'https://placehold.co/400x400',
    data_ai_hint: 'pet calming',
    category: 'Health',
    categorySlug: 'health',
    rating: 4.6,
    reviews: 98,
  },
];

async function seedDB() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    console.log('Please define the MONGODB_URI environment variable inside .env.local');
    console.log("Database seeding skipped.");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });

    console.log('Connected to MongoDB.');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products.');

    // Insert new products
    await Product.insertMany(products);
    console.log('Database seeded successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('Disconnected from MongoDB.');
    }
  }
}

seedDB();
