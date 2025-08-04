
import mongoose from 'mongoose';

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

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
