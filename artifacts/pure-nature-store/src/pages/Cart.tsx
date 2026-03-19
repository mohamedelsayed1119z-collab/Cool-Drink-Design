import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useGetCart, 
  useRemoveFromCart, 
  usePlaceOrder,
  getGetCartQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "الاسم مطلوب"),
  customerPhone: z.string().min(8, "رقم الهاتف مطلوب"),
  customerAddress: z.string().min(5, "العنوان مطلوب"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Cart() {
  const [, setLocation] = useLocation();
  const { data: cartItems, isLoading } = useGetCart();
  const { mutate: removeItem } = useRemoveFromCart();
  const { mutate: placeOrder, isPending: isPlacing } = usePlaceOrder();
  
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { customerName: "", customerPhone: "", customerAddress: "" }
  });

  const totalAmount = cartItems?.reduce((sum, item) => sum + ((item.product?.price || 0) * item.quantity), 0) || 0;

  const handleRemove = (id: number) => {
    removeItem({ id }, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() })
    });
  };

  const onSubmit = (data: CheckoutForm) => {
    if (!cartItems || cartItems.length === 0) return;

    placeOrder({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        toast({
          title: "تم تأكيد الطلب!",
          description: "شكراً لك، سيتم التواصل معك قريباً.",
        });
        setLocation("/");
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "خطأ",
          description: "حدث خطأ أثناء تأكيد الطلب.",
        });
      }
    });
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>;
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20 px-4">
        <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-3xl shadow-sm border border-border">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">سلة المشتريات فارغة</h2>
          <p className="text-muted-foreground mb-8">لم تقم بإضافة أي منتجات إلى سلتك حتى الآن.</p>
          <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors">
            <ArrowRight className="w-5 h-5" />
            العودة للتسوق
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-foreground mb-10">سلة المشتريات</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Cart Items List */}
          <div className="lg:col-span-7 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row bg-white rounded-2xl p-4 shadow-sm border border-border gap-6 items-center">
                <div className="w-full sm:w-32 h-32 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                  {item.product?.imageUrl ? (
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">صورة</div>
                  )}
                </div>
                
                <div className="flex-grow flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{item.product?.name}</h3>
                    <p className="text-muted-foreground text-sm">{item.product?.category}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="bg-secondary px-4 py-1.5 rounded-full text-sm font-bold text-foreground">
                      الكمية: {item.quantity}
                    </div>
                    <span className="text-xl font-black text-primary">{item.product?.price} ج.م</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleRemove(item.id)}
                  className="p-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl shadow-lg shadow-black/5 border border-border p-8 sticky top-28">
              <h2 className="text-2xl font-bold text-foreground mb-6">ملخص الطلب</h2>
              
              <div className="flex justify-between items-center py-4 border-b border-border/50 mb-6">
                <span className="text-muted-foreground font-medium">المجموع الإجمالي</span>
                <span className="text-3xl font-black text-foreground">{totalAmount} ج.م</span>
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">الاسم بالكامل</label>
                  <input 
                    {...form.register("customerName")}
                    className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="أدخل اسمك"
                  />
                  {form.formState.errors.customerName && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.customerName.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">رقم الهاتف</label>
                  <input 
                    {...form.register("customerPhone")}
                    className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="أدخل رقم هاتفك"
                  />
                  {form.formState.errors.customerPhone && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.customerPhone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">عنوان التوصيل</label>
                  <textarea 
                    {...form.register("customerAddress")}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
                    placeholder="أدخل عنوان التوصيل بالتفصيل"
                  />
                  {form.formState.errors.customerAddress && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.customerAddress.message}</p>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={isPlacing}
                  className="w-full py-4 mt-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isPlacing ? "جاري تأكيد الطلب..." : "تأكيد الطلب الآن"}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
