import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  original_price: number | null;
  category_id: string;
  image_url: string;
  sizes: string[];
  colors: string[];
  is_featured: boolean;
  is_new_arrival: boolean;
  stock: number;
  categories?: Category;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}
