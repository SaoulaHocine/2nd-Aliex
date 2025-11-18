import { ShoppingBag, Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2.5">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold">Gifts Basket</h1>
              <p className="text-blue-100 text-sm">Exclusive AliExpress Deals</p>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
            <Zap className="w-5 h-5 text-yellow-300" />
            <span className="font-medium">Limited Time Offers</span>
          </div>
        </div>
      </div>
    </header>
  );
}
