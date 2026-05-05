import { useState, useEffect } from 'react';
import { X, ShoppingBag, ChevronRight } from 'lucide-react';
import type { Product, CartItem } from '../lib/supabase';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || '');
      setQuantity(1);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!product) return null;

  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : null;

  const handleAdd = () => {
    if (!selectedSize || !selectedColor) return;
    onAddToCart({ product, size: selectedSize, color: selectedColor, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-3xl sm:rounded-none max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative w-full sm:w-1/2 bg-stone-100 aspect-square sm:aspect-auto flex-shrink-0">
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          {product.is_new_arrival && (
            <span className="absolute top-4 left-4 bg-stone-900 text-white text-xs font-semibold px-2 py-1 tracking-wide">New</span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col overflow-y-auto p-6 sm:p-8 w-full">
          <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-stone-900 transition-colors z-10">
            <X size={22} />
          </button>

          <p className="text-xs text-stone-400 tracking-widest uppercase mb-2">{product.categories?.name}</p>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug mb-3">{product.name}</h2>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-stone-900">${product.price.toFixed(2)}</span>
            {product.original_price && (
              <>
                <span className="text-stone-400 line-through text-lg">${product.original_price.toFixed(2)}</span>
                <span className="text-red-600 text-sm font-semibold bg-red-50 px-2 py-0.5">-{discount}%</span>
              </>
            )}
          </div>

          <p className="text-stone-500 text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Color */}
          {product.colors.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold text-stone-700 uppercase tracking-widest mb-2.5">
                Color: <span className="font-normal normal-case tracking-normal text-stone-500">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 text-xs border transition-colors ${selectedColor === color ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 text-stone-700 hover:border-stone-400'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {product.sizes.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-stone-700 uppercase tracking-widest mb-2.5">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-10 text-xs border transition-colors ${selectedSize === size ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 text-stone-700 hover:border-stone-400'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-stone-200">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors text-lg"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-medium text-stone-900">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors text-lg"
              >
                +
              </button>
            </div>
            <span className="text-xs text-stone-400">{product.stock} in stock</span>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAdd}
            disabled={!selectedSize || !selectedColor}
            className={`w-full py-4 flex items-center justify-center gap-2 text-sm font-semibold tracking-wide transition-all ${
              added
                ? 'bg-green-700 text-white'
                : 'bg-stone-900 text-white hover:bg-stone-700 disabled:bg-stone-200 disabled:text-stone-400 disabled:cursor-not-allowed'
            }`}
          >
            {added ? (
              <>Added to Bag <ChevronRight size={16} /></>
            ) : (
              <><ShoppingBag size={16} /> Add to Bag</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
