import { useState } from 'react';
import { ExternalLink, TrendingUp, Star, Tag, Calendar, Check } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [copied, setCopied] = useState(false);
  const savings = product.origin_price - product.discount_price;
  const hasPromoCode = product.code_name && product.code_end_time;
  const isCodeActive = hasPromoCode && new Date(product.code_end_time!) > new Date();

  const handleCopyCode = async () => {
    if (product.code_name) {
      await navigator.clipboard.writeText(product.code_name);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100">
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={product.image_url}
          alt={product.description}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          {product.discount_percentage}% OFF
        </div>
        {product.video_url && (
          <div className="absolute top-3 left-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm">
            VIDEO
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-gray-800 font-medium text-base line-clamp-2 mb-3 min-h-[3rem] leading-relaxed">
          {product.description}
        </h3>

        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-3xl font-bold text-gray-900">
            {product.currency} {product.discount_price.toFixed(2)}
          </span>
          <span className="text-lg text-gray-400 line-through">
            {product.currency} {product.origin_price.toFixed(2)}
          </span>
        </div>

        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 mb-4">
          <div className="text-2xl font-bold text-green-800">
            Save {product.currency} {savings.toFixed(2)}
          </div>
        </div>

        {isCodeActive && (
          <div className="bg-green-50 border-2 border-dashed border-green-400 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-green-700" />
              <span className="text-xs font-bold text-green-800 uppercase tracking-wider">
                Promo Code
              </span>
            </div>
            <button
              onClick={handleCopyCode}
              className={`w-full text-center mb-3 p-3 rounded-lg transition-all duration-300 cursor-pointer ${
                copied
                  ? 'bg-green-600 text-white border-2 border-solid border-green-600'
                  : 'bg-white text-green-900 border-2 border-dashed border-green-400 hover:bg-green-100'
              }`}
            >
              <div className="text-xl font-mono font-bold flex items-center justify-center gap-2">
                {product.code_name}
                {copied && <Check className="w-5 h-5" />}
              </div>
              {copied && (
                <div className="text-xs font-semibold mt-1">Copied!</div>
              )}
            </button>
            <div className="text-xs text-green-600 flex items-center gap-1 mb-2">
              <Calendar className="w-3 h-3" />
              Expires: {new Date(product.code_end_time!).toLocaleDateString()}
            </div>
            {product.code_value && (
              <div className="text-sm font-bold text-green-800">
                Extra {product.currency} {product.code_value.toFixed(2)} off
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-4 text-center">
          <div className="bg-gray-50 rounded-lg p-2">
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
            <div className="text-xs font-semibold text-gray-900">{product.sales_180_day.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Sold</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-2">
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            </div>
            <div className="text-xs font-semibold text-gray-900">{product.positive_feedback}%</div>
            <div className="text-xs text-gray-500">Rating</div>
          </div>
        </div>

        <a
          href={product.promotion_url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          Get Deal
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
