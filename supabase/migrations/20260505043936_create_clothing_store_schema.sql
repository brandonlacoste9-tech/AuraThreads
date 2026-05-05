/*
  # Clothing Store Schema

  ## New Tables
  - `categories` - Product categories (Men, Women, Kids, etc.)
    - `id` (uuid, PK)
    - `name` (text)
    - `slug` (text, unique)
    - `description` (text)
  - `products` - Store products
    - `id` (uuid, PK)
    - `name` (text)
    - `description` (text)
    - `price` (numeric)
    - `original_price` (numeric, nullable - for sale items)
    - `category_id` (uuid, FK -> categories)
    - `image_url` (text)
    - `sizes` (text array)
    - `colors` (text array)
    - `is_featured` (boolean)
    - `is_new_arrival` (boolean)
    - `stock` (integer)
    - `created_at` (timestamptz)

  ## Security
  - RLS enabled on both tables
  - Public read access (no auth required)
  - No write access from client

  ## Seed Data
  - 4 categories: Men, Women, Kids, Accessories
  - 12 sample products
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  price numeric(10,2) NOT NULL,
  original_price numeric(10,2),
  category_id uuid REFERENCES categories(id),
  image_url text NOT NULL,
  sizes text[] DEFAULT '{}',
  colors text[] DEFAULT '{}',
  is_featured boolean DEFAULT false,
  is_new_arrival boolean DEFAULT false,
  stock integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

-- Seed categories
INSERT INTO categories (name, slug, description) VALUES
  ('Men', 'men', 'Classic and modern styles for men'),
  ('Women', 'women', 'Elegant and contemporary styles for women'),
  ('Kids', 'kids', 'Fun and comfortable clothing for kids'),
  ('Accessories', 'accessories', 'Complete your look with our accessories')
ON CONFLICT (slug) DO NOTHING;

-- Seed products
INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Classic Oxford Shirt',
  'A timeless Oxford shirt crafted from premium cotton. Perfect for business casual or smart weekend wear.',
  89.00, 120.00,
  (SELECT id FROM categories WHERE slug = 'men'),
  'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['XS','S','M','L','XL','XXL'], ARRAY['White','Blue','Navy'],
  true, false, 45
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Classic Oxford Shirt');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Slim Fit Chinos',
  'Modern slim-fit chinos made from stretch cotton blend for all-day comfort and a sharp silhouette.',
  75.00, NULL,
  (SELECT id FROM categories WHERE slug = 'men'),
  'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['28','30','32','34','36','38'], ARRAY['Khaki','Navy','Olive','Black'],
  false, true, 60
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Slim Fit Chinos');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Merino Wool Sweater',
  'Luxuriously soft merino wool sweater. Naturally temperature-regulating and perfect for layering.',
  130.00, NULL,
  (SELECT id FROM categories WHERE slug = 'men'),
  'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['S','M','L','XL'], ARRAY['Charcoal','Camel','Forest Green'],
  true, false, 30
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Merino Wool Sweater');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Floral Wrap Dress',
  'A stunning floral wrap dress with a flattering silhouette. Ideal for brunches, events, or a day out.',
  95.00, 140.00,
  (SELECT id FROM categories WHERE slug = 'women'),
  'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['XS','S','M','L','XL'], ARRAY['Floral Blue','Floral Pink'],
  true, false, 25
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Floral Wrap Dress');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'High-Waist Tailored Trousers',
  'Sharp high-waist trousers with a wide leg cut. Made from a premium woven fabric for a polished look.',
  110.00, NULL,
  (SELECT id FROM categories WHERE slug = 'women'),
  'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['XS','S','M','L','XL'], ARRAY['Black','Ivory','Taupe'],
  false, true, 40
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'High-Waist Tailored Trousers');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Linen Blazer',
  'Relaxed yet refined linen blazer. A summer staple that transitions effortlessly from day to evening.',
  165.00, NULL,
  (SELECT id FROM categories WHERE slug = 'women'),
  'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['XS','S','M','L'], ARRAY['Sand','White','Sage'],
  true, true, 20
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Linen Blazer');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Ribbed Knit Midi Skirt',
  'A cozy ribbed knit midi skirt with an elastic waistband. Pairs perfectly with oversized knits or fitted tops.',
  65.00, 85.00,
  (SELECT id FROM categories WHERE slug = 'women'),
  'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['XS','S','M','L','XL'], ARRAY['Cream','Dusty Rose','Black'],
  false, false, 55
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Ribbed Knit Midi Skirt');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Kids Graphic Tee',
  'Soft cotton tee with a fun graphic print. Durable enough for play and comfortable for all-day wear.',
  25.00, NULL,
  (SELECT id FROM categories WHERE slug = 'kids'),
  'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['2T','3T','4T','5T','6','7','8'], ARRAY['White','Yellow','Red'],
  false, true, 80
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Kids Graphic Tee');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Kids Denim Dungarees',
  'Classic denim dungarees with adjustable straps. Tough enough for adventures and easy to put on.',
  45.00, NULL,
  (SELECT id FROM categories WHERE slug = 'kids'),
  'https://images.pexels.com/photos/1619671/pexels-photo-1619671.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['2T','3T','4T','5T','6','7','8'], ARRAY['Blue Denim','Black Denim'],
  false, false, 50
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Kids Denim Dungarees');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Leather Belt',
  'Full-grain leather belt with a brushed silver buckle. A refined accessory that completes any outfit.',
  55.00, NULL,
  (SELECT id FROM categories WHERE slug = 'accessories'),
  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['S','M','L','XL'], ARRAY['Tan','Black','Dark Brown'],
  false, false, 70
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Leather Belt');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Cashmere Scarf',
  'Incredibly soft pure cashmere scarf. Lightweight yet warm — a luxurious everyday essential.',
  85.00, 110.00,
  (SELECT id FROM categories WHERE slug = 'accessories'),
  'https://images.pexels.com/photos/3307863/pexels-photo-3307863.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['One Size'], ARRAY['Camel','Grey','Burgundy','Navy'],
  true, false, 35
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Cashmere Scarf');

INSERT INTO products (name, description, price, original_price, category_id, image_url, sizes, colors, is_featured, is_new_arrival, stock)
SELECT
  'Canvas Tote Bag',
  'Sturdy canvas tote with reinforced handles and an interior zip pocket. Stylish and endlessly practical.',
  40.00, NULL,
  (SELECT id FROM categories WHERE slug = 'accessories'),
  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['One Size'], ARRAY['Natural','Black','Navy'],
  false, true, 90
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Canvas Tote Bag');
