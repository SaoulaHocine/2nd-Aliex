/*
  # Create Products Table for AliExpress Affiliate Store

  ## Overview
  This migration creates the products table to store AliExpress affiliate product data
  with comprehensive product details, pricing, commission rates, and promotion codes.

  ## New Tables
  1. `products`
    - `id` (uuid, primary key) - Unique identifier
    - `product_id` (text, unique) - AliExpress product ID
    - `image_url` (text) - Main product image URL
    - `video_url` (text, nullable) - Product video URL if available
    - `description` (text) - Product description
    - `origin_price` (numeric) - Original price before discount
    - `discount_price` (numeric) - Price after discount
    - `discount_percentage` (numeric) - Discount percentage
    - `currency` (text) - Currency code (USD)
    - `direct_commission_rate` (numeric) - Direct linking commission rate
    - `direct_commission_amount` (numeric) - Estimated direct commission
    - `indirect_commission_rate` (numeric) - Indirect linking commission rate
    - `indirect_commission_amount` (numeric) - Estimated indirect commission
    - `sales_180_day` (integer) - Sales count in last 180 days
    - `positive_feedback` (numeric) - Positive feedback percentage
    - `promotion_url` (text) - Affiliate promotion link
    - `code_name` (text, nullable) - Promo code name
    - `code_start_time` (timestamptz, nullable) - Promo code start date
    - `code_end_time` (timestamptz, nullable) - Promo code end date
    - `code_value` (numeric, nullable) - Promo code discount value
    - `code_quantity` (integer, nullable) - Available promo code quantity
    - `code_minimum_spend` (numeric, nullable) - Minimum spend for promo code
    - `created_at` (timestamptz) - Record creation timestamp
    - `updated_at` (timestamptz) - Record update timestamp

  ## Security
  - Enable RLS on products table
  - Add policy for public read access (affiliate showcase site)
  - Add policy for authenticated admin write access

  ## Indexes
  - Index on product_id for fast lookups
  - Index on discount_percentage for sorting deals
  - Index on sales_180_day for popularity sorting
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id text UNIQUE NOT NULL,
  image_url text NOT NULL,
  video_url text,
  description text NOT NULL,
  origin_price numeric NOT NULL,
  discount_price numeric NOT NULL,
  discount_percentage numeric NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  direct_commission_rate numeric NOT NULL,
  direct_commission_amount numeric NOT NULL,
  indirect_commission_rate numeric NOT NULL,
  indirect_commission_amount numeric NOT NULL,
  sales_180_day integer NOT NULL DEFAULT 0,
  positive_feedback numeric NOT NULL,
  promotion_url text NOT NULL,
  code_name text,
  code_start_time timestamptz,
  code_end_time timestamptz,
  code_value numeric,
  code_quantity integer,
  code_minimum_spend numeric,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_products_product_id ON products(product_id);
CREATE INDEX IF NOT EXISTS idx_products_discount_percentage ON products(discount_percentage DESC);
CREATE INDEX IF NOT EXISTS idx_products_sales_180_day ON products(sales_180_day DESC);
CREATE INDEX IF NOT EXISTS idx_products_positive_feedback ON products(positive_feedback DESC);
