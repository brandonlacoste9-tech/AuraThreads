import { useState } from 'react';
import { ShoppingBag, Heart } from 'lucide-react';
import type { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  onQuickAdd: (product: Product) => void;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onQuickAdd, onClick }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : null;

  return (
    <div className="group relative">
      {/* Image Container */}
      <div
        className="relative overflow-hidden bg-stone-100 cursor-pointer aspect-[3/4]"
        onClick={() => onClick(product)}
      >
        <div className={`absolute inset-0 bg-stone-200 transition-opacity duration-500 ${imageLoaded ? 'opacity-0' : 'opacity-100'}`} />
        <img
          src={product.image_url}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount && (
            <span className="bg-red-600 text-white text-xs font-semibold px-2 py-0.5 tracking-wide">
              -{discount}%
            </span>
          )}
          {product.is_new_arrival && (
            <span className="bg-stone-900 text-white text-xs font-semibold px-2 py-0.5 tracking-wide">
              New
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={e => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
        >
          <Heart size={14} fill={liked ? '#1c1917' : 'none'} className="text-stone-800" />
        </button>

        {/* Quick Add */}
        <button
          onClick={e => { e.stopPropagation(); onQuickAdd(product); }}
          className="absolute bottom-0 left-0 right-0 bg-stone-900 text-white text-xs font-semibold tracking-widest uppercase py-3 flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        >
          <ShoppingBag size={13} />
          Quick Add
        </button>
      </div>

      {/* Info */}
      <div className="pt-3 pb-1">
        <p className="text-xs text-stone-400 mb-1 tracking-wide uppercase">{product.categories?.name}</p>
        <button
          onClick={() => onClick(product)}
          className="text-stone-900 font-medium text-sm hover:text-stone-600 transition-colors text-left block w-full leading-snug mb-1.5"
        >
          {product.name}
        </button>
        <div className="flex items-center gap-2">
          <span className="text-stone-900 font-semibold text-sm">${product.price.toFixed(2)}</span>
          {product.original_price && (
            <span className="text-stone-400 line-through text-sm">${product.original_price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
