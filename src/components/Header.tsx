import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import type { Category } from '../lib/supabase';

interface HeaderProps {
  categories: Category[];
  cartCount: number;
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
  onCartOpen: () => void;
  onSearch: (query: string) => void;
}

export default function Header({ categories, cartCount, activeCategory, onCategoryChange, onCartOpen, onSearch }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => { onCategoryChange('all'); onSearch(''); }}
            className="text-2xl font-bold tracking-tight text-stone-900 hover:text-stone-600 transition-colors"
          >
            AURA THREADS
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => onCategoryChange('all')}
              className={`text-sm font-medium tracking-wide transition-colors ${activeCategory === 'all' ? 'text-stone-900 border-b-2 border-stone-900 pb-0.5' : 'text-stone-500 hover:text-stone-900'}`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.slug)}
                className={`text-sm font-medium tracking-wide transition-colors ${activeCategory === cat.slug ? 'text-stone-900 border-b-2 border-stone-900 pb-0.5' : 'text-stone-500 hover:text-stone-900'}`}
              >
                {cat.name}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="border-b border-stone-900 text-sm outline-none py-1 w-40 bg-transparent placeholder-stone-400"
                />
                <button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(''); onSearch(''); }}>
                  <X size={18} className="text-stone-500 hover:text-stone-900 transition-colors" />
                </button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="text-stone-600 hover:text-stone-900 transition-colors">
                <Search size={20} />
              </button>
            )}

            <button onClick={onCartOpen} className="relative text-stone-600 hover:text-stone-900 transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            <button className="lg:hidden text-stone-600 hover:text-stone-900 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-80 border-t border-stone-100' : 'max-h-0'}`}>
        <nav className="px-4 py-4 flex flex-col gap-4 bg-white">
          <button
            onClick={() => { onCategoryChange('all'); setMobileOpen(false); }}
            className={`text-sm font-medium tracking-wide text-left transition-colors ${activeCategory === 'all' ? 'text-stone-900' : 'text-stone-500'}`}
          >
            All Products
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { onCategoryChange(cat.slug); setMobileOpen(false); }}
              className={`text-sm font-medium tracking-wide text-left transition-colors ${activeCategory === cat.slug ? 'text-stone-900' : 'text-stone-500'}`}
            >
              {cat.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
