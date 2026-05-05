interface FeaturedBannerProps {
  onShopCategory: (slug: string) => void;
}

export default function FeaturedBanner({ onShopCategory }: FeaturedBannerProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Banner 1 */}
        <div
          className="relative overflow-hidden group cursor-pointer h-72 sm:h-80"
          onClick={() => onShopCategory('women')}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: 'url(https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=900)' }}
          />
          <div className="absolute inset-0 bg-stone-900/30 group-hover:bg-stone-900/40 transition-colors" />
          <div className="absolute bottom-6 left-6">
            <p className="text-white/80 text-xs tracking-widest uppercase mb-1">New Season</p>
            <h3 className="text-white text-2xl font-bold mb-3">Women's Collection</h3>
            <span className="text-white text-xs tracking-widest uppercase border-b border-white pb-0.5">Shop Now</span>
          </div>
        </div>

        {/* Banner 2 */}
        <div
          className="relative overflow-hidden group cursor-pointer h-72 sm:h-80"
          onClick={() => onShopCategory('men')}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: 'url(https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=900)' }}
          />
          <div className="absolute inset-0 bg-stone-900/30 group-hover:bg-stone-900/40 transition-colors" />
          <div className="absolute bottom-6 left-6">
            <p className="text-white/80 text-xs tracking-widest uppercase mb-1">Essentials</p>
            <h3 className="text-white text-2xl font-bold mb-3">Men's Collection</h3>
            <span className="text-white text-xs tracking-widest uppercase border-b border-white pb-0.5">Shop Now</span>
          </div>
        </div>
      </div>
    </section>
  );
}
