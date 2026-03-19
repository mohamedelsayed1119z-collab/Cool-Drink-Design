import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  useListProducts, 
  useAddToCart, 
  getGetCartQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { ShoppingCart, CheckCircle2, ShieldCheck, Leaf, Baby, Droplets } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { data: products, isLoading } = useListProducts();
  const { mutate: addToCart, isPending: isAdding } = useAddToCart();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleAddToCart = (productId: number) => {
    addToCart(
      { data: { productId, quantity: 1 } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
          toast({
            title: "تمت الإضافة للسلة",
            description: "تم إضافة المنتج إلى سلة المشتريات بنجاح.",
          });
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "خطأ",
            description: "حدث خطأ أثناء إضافة المنتج للسلة.",
          });
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-toddler.png`} 
            alt="Toddler drinking natural juice" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-6 py-2.5 mb-8"
          >
            <CheckCircle2 className="w-5 h-5 text-green-300" />
            <span className="text-white text-sm font-bold tracking-wide">بدون مواد حافظة — ١٠٠٪ طبيعي</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 drop-shadow-xl"
          >
            طبيعي من القلب
            <br />
            <span className="text-green-300">لصحة طفلك</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto font-medium leading-relaxed mb-10"
          >
            مشروبات طازجة خالية من أي مواد حافظة أو ألوان صناعية،
            مصنوعة من أجود الفواكه الطبيعية الكاملة.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#products" className="px-8 py-4 rounded-full font-bold text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all hover:-translate-y-1">
              تسوق الآن
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl shadow-black/5 border border-border/50 p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: ShieldCheck, label: "بدون مواد حافظة" },
              { icon: Leaf, label: "خالي من الألوان الصناعية" },
              { icon: Droplets, label: "فواكه طبيعية ١٠٠٪" },
              { icon: Baby, label: "آمن للأطفال من سنتين" },
            ].map((badge, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                  <badge.icon className="w-7 h-7 text-primary" />
                </div>
                <span className="text-sm md:text-base font-bold text-foreground">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">منتجاتنا المميزة</span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">نكهات تحب الطبيعة</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">كل قطرة مصنوعة بحب من أجود الفواكه الطازجة المقطوفة بعناية لتقديم أفضل قيمة غذائية.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-white rounded-3xl h-[400px] border border-border shadow-sm"></div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="aspect-[4/3] bg-secondary relative overflow-hidden">
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-accent/30 text-accent-foreground">
                      <Leaf className="w-16 h-16 opacity-20" />
                    </div>
                  )}
                  {product.category && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                      {product.category}
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2 flex-grow">{product.description}</p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-3xl font-black text-foreground">{product.price} <span className="text-base text-muted-foreground font-semibold">ج.م</span></span>
                    
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      disabled={!product.inStock || isAdding}
                      className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 shadow-md shadow-primary/20 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                  {!product.inStock && (
                    <p className="text-destructive text-sm font-bold mt-3 text-center">نفذت الكمية</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-border/50">
            <Leaf className="w-16 h-16 text-muted mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-2">لا توجد منتجات بعد</h3>
            <p className="text-muted-foreground mb-6">قم بإضافة منتجاتك الأولى من لوحة التحكم لتظهر هنا.</p>
            <Link href="/admin" className="inline-block px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold shadow-md">
              الذهاب للوحة التحكم
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
