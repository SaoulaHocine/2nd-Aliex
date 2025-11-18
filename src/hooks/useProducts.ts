import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import { supabase } from '../lib/supabase';
import { loadProductsFromCSV } from '../utils/importProducts';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('products')
          .select('*')
          .order('discount_percentage', { ascending: false });

        if (fetchError) throw fetchError;

        if (data && data.length > 0) {
          setProducts(data);
        } else {
          const csvProducts = loadProductsFromCSV();
          const { error: insertError } = await supabase
            .from('products')
            .insert(csvProducts);

          if (insertError) {
            console.warn('Could not insert CSV data:', insertError);
            setProducts(csvProducts);
          } else {
            setProducts(csvProducts);
          }
        }
      } catch (err) {
        const csvProducts = loadProductsFromCSV();
        setProducts(csvProducts);
        console.error('Error fetching from database, using CSV fallback:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return { products, loading, error };
}
