import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-white text-xl font-bold tracking-tight mb-4">AURA THREADS</h2>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Curated clothing for the modern wardrobe. Quality materials, thoughtful design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Shop</h3>
            <ul className="space-y-2.5">
              {['Men', 'Women', 'Kids', 'Accessories', 'Sale', 'New Arrivals'].map(item => (
                <li key={item}><a href="#" className="text-sm hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Help</h3>
            <ul className="space-y-2.5">
              {['Sizing Guide', 'Shipping & Returns', 'FAQ', 'Contact Us', 'Store Locator'].map(item => (
                <li key={item}><a href="#" className="text-sm hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Newsletter</h3>
            <p className="text-sm mb-4 leading-relaxed">Get 10% off your first order when you sign up.</p>
            <form onSubmit={e => e.preventDefault()} className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-stone-800 border border-stone-700 text-white text-sm px-3 py-2.5 placeholder-stone-500 outline-none focus:border-stone-500 transition-colors min-w-0"
              />
              <button type="submit" className="bg-white text-stone-900 text-xs font-semibold px-4 py-2.5 hover:bg-stone-200 transition-colors flex-shrink-0">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-500">&copy; 2026 Maison. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-stone-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-stone-500 hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="text-xs text-stone-500 hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
