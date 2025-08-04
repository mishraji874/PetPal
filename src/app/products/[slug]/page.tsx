
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ProductCard } from '@/components/product-card';
import { AddToCartButton } from './add-to-cart-button';
import { products as staticProducts, Product } from "@/lib/products";

const mockReviews = [
  {
    author: 'Anjali S.',
    rating: 5,
    comment: 'Absolutely fantastic product! My golden retriever, Leo, can\'t get enough of it. Highly recommend.',
    date: '2 weeks ago',
  },
  {
    author: 'Vikram R.',
    rating: 4,
    comment: 'Good quality and value for money. My cat seems to like it. Delivery was quick too.',
    date: '1 month ago',
  },
  {
    author: 'Priya K.',
    rating: 5,
    comment: 'A lifesaver for my anxious pup during thunderstorms. These calming chews work wonders!',
    date: '3 days ago',
  },
];

type ProductDetailPageProps = {
  params: {
    slug: string;
  };
};

async function getProduct(slug: string): Promise<Product | null> {
    if (!process.env.MONGODB_URI) {
        console.log('MONGODB_URI not found, using static product.');
        return staticProducts.find(p => p.slug === slug) || null;
    }
    try {
      const dbConnect = (await import("@/lib/mongodb")).default;
      const ProductModel = (await import("@/models/Product")).default;
      await dbConnect();
      const product = await ProductModel.findOne({ slug: slug }).lean();
      if (!product) return null;
      return JSON.parse(JSON.stringify(product)) as Product;
    } catch (error) {
        console.error("Failed to fetch product from DB, falling back to static data.", error);
        return staticProducts.find(p => p.slug === slug) || null;
    }
}

async function getRelatedProducts(category: string, currentProductId: string): Promise<Product[]> {
    if (!process.env.MONGODB_URI) {
        console.log('MONGODB_URI not found, using static related products.');
        return staticProducts.filter(p => p.category === category && p.id !== currentProductId).slice(0, 4);
    }
    try {
        const dbConnect = (await import("@/lib/mongodb")).default;
        const ProductModel = (await import("@/models/Product")).default;
        await dbConnect();
        const products = await ProductModel.find({ category: category, _id: { $ne: currentProductId } }).limit(4).lean();
        return JSON.parse(JSON.stringify(products)) as Product[];
    } catch (error) {
        console.error("Failed to fetch related products from DB, falling back to static data.", error);
        return staticProducts.filter(p => p.category === category && p.id !== currentProductId).slice(0, 4);
    }
}


export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = params;

  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.category, (product as any)._id || product.id);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-muted-foreground mb-4">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <Link href={`/category/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-primary">
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <span className="text-foreground">{product.name}</span>
      </div>

      {/* Product Section */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg bg-card border">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product.data_ai_hint}
          />
          <Badge variant="secondary" className="absolute top-4 left-4">{product.category}</Badge>
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>

          <div className="flex items-center gap-4 my-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'}`}
                />
              ))}
            </div>
            <span className="text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="text-muted-foreground text-base mb-6">{product.description}</p>

          <div className="text-4xl font-bold text-primary mb-6">₹{product.price.toLocaleString()}</div>

          <AddToCartButton product={product} />
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="space-y-8">
          {mockReviews.map((review, index) => (
            <div key={index} className="border-b pb-6">
              <div className="flex items-center mb-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'}`}
                    />
                  ))}
                </div>
                <p className="ml-4 font-semibold">{review.author}</p>
                <p className="ml-auto text-sm text-muted-foreground">{review.date}</p>
              </div>
              <p className="text-muted-foreground">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
