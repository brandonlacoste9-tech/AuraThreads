import { useState, useEffect, useRef } from 'react';
import { supabase } from './lib/supabase';
import type { Category, Product, CartItem } from './lib/supabase';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedBanner from './components/FeaturedBanner';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { SlidersHorizontal } from 'lucide-react';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export default function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const [{ data: cats }, { data: prods }] = await Promise.all([
        supabase.from('categories').select('*').order('name'),
        supabase.from('products').select('*, categories(id, name, slug, description)').order('created_at'),
      ]);
      if (cats) setCategories(cats);
      if (prods) setProducts(prods as Product[]);
      setLoading(false);
    }
    load();
  }, []);

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    setSearchQuery('');
    setTimeout(() => catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setActiveCategory('all');
    if (query) setTimeout(() => catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const handleShopNow = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickAdd = (product: Product) => {
    const item: CartItem = {
      product,
      size: product.sizes[0] || '',
      color: product.colors[0] || '',
      quantity: 1,
    };
    addToCart(item);
  };

  const addToCart = (item: CartItem) => {
    setCartItems(prev => {
      const idx = prev.findIndex(
        c => c.product.id === item.product.id && c.size === item.size && c.color === item.color
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + item.quantity };
        return updated;
      }
      return [...prev, item];
    });
    setCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const updateQty = (index: number, delta: number) => {
    setCartItems(prev => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) return prev.filter((_, i) => i !== index);
      updated[index] = { ...updated[index], quantity: newQty };
      return updated;
    });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products
    .filter(p => {
      if (activeCategory !== 'all' && p.categories?.slug !== activeCategory) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'newest') return Number(b.is_new_arrival) - Number(a.is_new_arrival);
      return Number(b.is_featured) - Number(a.is_featured);
    });

  const featuredProducts = products.filter(p => p.is_featured);

  const activeCategoryName = activeCategory === 'all'
    ? 'All Products'
    : categories.find(c => c.slug === activeCategory)?.name ?? activeCategory;

  return (
    <div className="min-h-screen bg-white">
      <Header
        categories={categories}
        cartCount={cartCount}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onCartOpen={() => setCartOpen(true)}
        onSearch={handleSearch}
      />

      {activeCategory === 'all' && !searchQuery && (
        <>
          <Hero onShopNow={handleShopNow} />
          {featuredProducts.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-xs text-stone-400 tracking-widest uppercase mb-2">Handpicked</p>
                  <h2 className="text-3xl font-bold text-stone-900">Featured Pieces</h2>
                </div>
                <button onClick={handleShopNow} className="text-xs text-stone-500 hover:text-stone-900 transition-colors tracking-widest uppercase border-b border-stone-300 hover:border-stone-900 pb-0.5">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {featuredProducts.slice(0, 4).map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onQuickAdd={handleQuickAdd}
                    onClick={setSelectedProduct}
                  />
                ))}
              </div>
            </section>
          )}
          <FeaturedBanner onShopCategory={handleCategoryChange} />
        </>
      )}

      <section ref={catalogRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
          <div>
            {searchQuery ? (
              <>
                <p className="text-xs text-stone-400 tracking-widest uppercase mb-1">Search Results</p>
                <h2 className="text-2xl font-bold text-stone-900">"{searchQuery}"</h2>
              </>
            ) : (
              <>
                <p className="text-xs text-stone-400 tracking-widest uppercase mb-1">
                  {activeCategory === 'all' ? 'Entire Collection' : 'Category'}
                </p>
                <h2 className="text-2xl font-bold text-stone-900">{activeCategoryName}</h2>
              </>
            )}
            <p className="text-xs text-stone-400 mt-1">{filteredProducts.length} products</p>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <SlidersHorizontal size={14} className="text-stone-400" />
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortOption)}
              className="border border-stone-200 text-stone-700 text-xs py-2 pl-3 pr-7 bg-white outline-none hover:border-stone-400 transition-colors appearance-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-stone-200 aspect-[3/4] mb-3" />
                <div className="bg-stone-200 h-3 w-3/4 mb-2 rounded" />
                <div className="bg-stone-200 h-3 w-1/2 rounded" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24 text-stone-400">
            <p className="text-lg font-medium mb-2">No products found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickAdd={handleQuickAdd}
                onClick={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </section>

      {activeCategory === 'all' && !searchQuery && (
        <section className="border-y border-stone-100 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { title: 'Free Shipping', desc: 'On orders over $150' },
                { title: 'Easy Returns', desc: '30-day return policy' },
                { title: 'Secure Payment', desc: 'SSL encrypted checkout' },
                { title: 'Expert Support', desc: 'Mon–Fri, 9am–6pm' },
              ].map(item => (
                <div key={item.title}>
                  <p className="text-sm font-semibold text-stone-900 mb-1">{item.title}</p>
                  <p className="text-xs text-stone-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={item => { addToCart(item); setSelectedProduct(null); }}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />
    </div>
  );
}
