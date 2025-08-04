
// This script is used to seed the database with initial product data.
// To run this script, execute `node seed.js` in your terminal.
// Make sure you have your .env.local file set up with your Supabase credentials.

const { createClient } = require('@supabase/supabase-js');

const products = [
  {
    id: '1',
    name: 'Premium Dog Food - Chicken & Rice',
    slug: 'premium-dog-food-chicken-rice',
    description: 'A balanced and nutritious meal for adult dogs, made with real chicken and wholesome rice.',
    price: 1899,
    image: 'https://placehold.co/400x400.png',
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
    image: 'https://placehold.co/400x400.png',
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
    category: 'Health',
    categorySlug: 'health',
    rating: 4.6,
    reviews: 98,
  },
];


async function seedDB() {
  // We need to load environment variables from .env.local
  require('dotenv').config({ path: './.env.local' });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;


  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Supabase URL or Anon Key is missing. Please check your .env.local file.");
    return;
  }
  
  // Use the service role key for admin-level access to bypass RLS for seeding.
  if (!supabaseServiceRoleKey) {
      console.warn("\nWARNING: SUPABASE_SERVICE_ROLE_KEY is not set in .env.local.");
      console.warn("Seeding will be done with the public anon key.");
      console.warn("This may fail if you have Row Level Security (RLS) enabled on the 'products' table.\n");
  }

  const supabase = createClient(supabaseUrl, supabaseServiceRoleKey || supabaseAnonKey);


  console.log('Connected to Supabase. Starting to seed...');

  // The table name is 'products'
  const tableName = 'products';

  try {
    // Supabase doesn't have a built-in way to "create table if not exists" via the client library.
    // This must be done in the Supabase Dashboard SQL Editor first.
    // We will assume the table exists but might be empty.
    
    // First, let's delete all existing rows to prevent duplicates on re-seeding.
    console.log(`Deleting existing data from "${tableName}"...`);
    const { error: deleteError } = await supabase.from(tableName).delete().gt('id', 0); // gt condition is a bit of a hack to delete all rows
    if (deleteError) {
        // If the error is that the table doesn't exist, we can ignore it and proceed.
        if (deleteError.code === '42P01') {
             console.log("Table 'products' does not exist yet. It will be created by the first insert if permissions allow. Skipping deletion.");
        } else {
            console.error('Error deleting data:', deleteError.message);
            throw deleteError;
        }
    } else {
        console.log('Existing data deleted.');
    }
    
    // Now, insert the new data
    console.log(`Inserting ${products.length} products...`);
    const { data, error: insertError } = await supabase.from(tableName).insert(products);

    if (insertError) {
      console.error('Error inserting data:', insertError.message);
      if(insertError.code === '42P01') {
          console.error("\nERROR: The table 'products' does not exist in your Supabase database.");
          console.error("Please create it first in the Supabase Dashboard > Table Editor > Create a new table.");
          console.error("Ensure it has columns matching the product data (id, name, slug, description, etc.).\n");
      }
      throw insertError;
    }

    console.log('Database seeded successfully!');
    console.log(`${products.length} products inserted.`);

  } catch (error) {
    console.error('\nSeeding failed. Please check the errors above.');
  }
}

seedDB();
