import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import type { CartItem } from '../lib/supabase';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onRemove: (index: number) => void;
  onUpdateQty: (index: number, delta: number) => void;
}

export default function CartDrawer({ open, items, onClose, onRemove, onUpdateQty }: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-stone-700" />
            <h2 className="font-bold text-stone-900 tracking-wide">Your Bag</h2>
            {items.length > 0 && (
              <span className="text-xs text-stone-500">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
            )}
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-900 transition-colors">
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-stone-400">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="text-sm font-medium">Your bag is empty</p>
              <button onClick={onClose} className="text-xs text-stone-500 underline hover:text-stone-800 transition-colors">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="p-6 flex flex-col gap-5">
              {items.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-20 h-24 bg-stone-100 flex-shrink-0 overflow-hidden">
                    <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-sm font-semibold text-stone-900 leading-snug pr-2">{item.product.name}</h3>
                      <button onClick={() => onRemove(i)} className="text-stone-300 hover:text-red-500 transition-colors flex-shrink-0">
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-xs text-stone-400 mb-3">{item.color} · {item.size}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-stone-200 h-7">
                        <button
                          onClick={() => onUpdateQty(i, -1)}
                          className="w-7 h-full flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="w-6 text-center text-xs font-medium text-stone-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(i, 1)}
                          className="w-7 h-full flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-stone-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-stone-100 p-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Subtotal</span>
              <span className="font-semibold text-stone-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-stone-400">
              <span>Shipping & taxes calculated at checkout</span>
            </div>
            <button className="w-full bg-stone-900 text-white py-4 text-sm font-semibold tracking-wide hover:bg-stone-700 transition-colors">
              Checkout
            </button>
            <button onClick={onClose} className="w-full text-xs text-stone-500 hover:text-stone-900 transition-colors underline">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
