interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 via-stone-900/40 to-transparent" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          <p className="text-stone-300 text-sm font-medium tracking-[0.2em] uppercase mb-4">
            New Collection 2026
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
            Timeless
            <br />
            <span className="text-stone-300">Style</span>
          </h1>
          <p className="text-stone-200 text-lg leading-relaxed mb-10 max-w-md">
            Discover curated pieces that blend modern sophistication with enduring craftsmanship. Built to last, designed to impress.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={onShopNow}
              className="px-8 py-4 bg-white text-stone-900 text-sm font-semibold tracking-wide hover:bg-stone-100 transition-colors"
            >
              Shop Now
            </button>
            <button
              onClick={onShopNow}
              className="px-8 py-4 border border-white text-white text-sm font-semibold tracking-wide hover:bg-white/10 transition-colors"
            >
              View Lookbook
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}
