import { Link, useLocation } from "wouter";
import { ShoppingBag, Leaf, Settings } from "lucide-react";
import { useGetCart } from "@workspace/api-client-react";

export function Navbar() {
  const [location] = useLocation();
  const { data: cartItems } = useGetCart();

  const cartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-foreground">بيورنيتشر</h1>
              <p className="text-xs font-bold text-primary tracking-widest uppercase">مشروبات طبيعية ١٠٠٪</p>
            </div>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className={`text-sm font-bold transition-colors ${location === '/' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              الرئيسية
            </Link>
            <Link 
              href="/#products" 
              className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
            >
              منتجاتنا
            </Link>
            <Link 
              href="/admin" 
              className={`text-sm font-bold flex items-center gap-2 transition-colors ${location === '/admin' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Settings className="w-4 h-4" />
              لوحة التحكم
            </Link>
          </div>

          {/* Cart */}
          <div className="flex items-center gap-4">
            <Link 
              href="/cart" 
              className="relative p-3 rounded-full hover:bg-secondary transition-colors"
            >
              <ShoppingBag className="w-6 h-6 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}
