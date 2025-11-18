export interface Product {
  id: string;
  product_id: string;
  image_url: string;
  video_url: string | null;
  description: string;
  origin_price: number;
  discount_price: number;
  discount_percentage: number;
  currency: string;
  direct_commission_rate: number;
  direct_commission_amount: number;
  indirect_commission_rate: number;
  indirect_commission_amount: number;
  sales_180_day: number;
  positive_feedback: number;
  promotion_url: string;
  code_name: string | null;
  code_start_time: string | null;
  code_end_time: string | null;
  code_value: number | null;
  code_quantity: number | null;
  code_minimum_spend: number | null;
  created_at: string;
  updated_at: string;
}
