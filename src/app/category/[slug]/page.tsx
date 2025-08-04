
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, PawPrint } from 'lucide-react';
import { products as staticProducts, Product } from '@/lib/products';

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

async function getProducts(categorySlug: string): Promise<Product[]> {
    const query = categorySlug !== 'deals' ? { categorySlug: categorySlug } : {};
    
    if (!process.env.MONGODB_URI) {
        console.log('MONGODB_URI not found, using static products for category.');
        if (categorySlug === 'deals') return staticProducts;
        return staticProducts.filter(p => p.categorySlug === categorySlug);
    }

    try {
        const dbConnect = (await import("@/lib/mongodb")).default;
        const ProductModel = (await import("@/models/Product")).default;
        await dbConnect();
        const products = await ProductModel.find(query).lean();
        return JSON.parse(JSON.stringify(products)) as Product[];
    } catch (error) {
        console.error("Failed to fetch category products from DB, falling back to static data.", error);
        if (categorySlug === 'deals') return staticProducts;
        return staticProducts.filter(p => p.categorySlug === categorySlug);
    }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { slug } = params;
    
    const categoryName = typeof slug === 'string' ? slug.charAt(0).toUpperCase() + slug.slice(1) : '';

    const validCategories = ['Food', 'Toys', 'Grooming', 'Health', 'Deals'];
    if (!validCategories.map(c => c.toLowerCase()).includes(categoryName.toLowerCase())) {
        notFound();
    }

    const filteredProducts = await getProducts(slug);

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row mb-8">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{categoryName}</h1>
                    <p className="text-muted-foreground mt-1">
                        Showing {filteredProducts.length} products
                    </p>
                </div>
                <div className="flex w-full max-w-md items-center gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Search in this category..." className="pl-10" />
                    </div>
                    <Select>
                        <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="featured">Featured</SelectItem>
                        <SelectItem value="price-asc">Price: Low to High</SelectItem>
                        <SelectItem value="price-desc">Price: High to Low</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                     <PawPrint className="mx-auto h-24 w-24 text-muted-foreground" />
                     <h2 className="mt-4 text-2xl font-bold">Coming Soon!</h2>
                     <p className="mt-2 text-muted-foreground">We're working on bringing the best {categoryName} to our store. Check back soon!</p>
                </div>
            )}
            
        </div>
    );
}
