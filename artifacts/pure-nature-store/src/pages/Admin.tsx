import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListProducts, 
  useCreateProduct, 
  useDeleteProduct, 
  useListOrders,
  getListProductsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Package, ListOrdered, Edit, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const productSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  description: z.string().optional(),
  price: z.coerce.number().min(1, "السعر مطلوب"),
  imageUrl: z.string().optional(),
  category: z.string().optional(),
  inStock: z.boolean().default(true),
});

type ProductForm = z.infer<typeof productSchema>;

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const { data: products, isLoading: loadingProducts } = useListProducts();
  const { data: orders, isLoading: loadingOrders } = useListOrders();
  
  const { mutate: createProduct, isPending: isCreating } = useCreateProduct();
  const { mutate: deleteProduct } = useDeleteProduct();
  
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const form = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "", description: "", price: 0, imageUrl: "", category: "", inStock: true
    }
  });

  const onSubmit = (data: ProductForm) => {
    createProduct({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        setIsDialogOpen(false);
        form.reset();
        toast({ title: "تمت الإضافة", description: "تم إضافة المنتج بنجاح." });
      },
      onError: () => {
        toast({ variant: "destructive", title: "خطأ", description: "فشل في إضافة المنتج." });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
      deleteProduct({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          toast({ title: "تم الحذف", description: "تم حذف المنتج بنجاح." });
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-foreground mb-8">لوحة التحكم</h1>

        {/* Tabs */}
        <div className="flex space-x-4 rtl:space-x-reverse mb-8 border-b border-border/50 pb-px">
          <button 
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-6 py-3 font-bold text-lg border-b-2 transition-colors ${activeTab === 'products' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            <Package className="w-5 h-5" /> المنتجات
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-6 py-3 font-bold text-lg border-b-2 transition-colors ${activeTab === 'orders' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            <ListOrdered className="w-5 h-5" /> الطلبات
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-border">
              <div>
                <h2 className="text-2xl font-bold">إدارة المنتجات</h2>
                <p className="text-muted-foreground">أضف، عدل، أو احذف منتجات متجرك.</p>
              </div>
              <button 
                onClick={() => setIsDialogOpen(true)}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold shadow-md hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-5 h-5" /> إضافة منتج جديد
              </button>
            </div>

            {loadingProducts ? (
              <div className="py-20 text-center text-muted-foreground font-bold">جاري تحميل المنتجات...</div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
                <table className="w-full text-right">
                  <thead className="bg-secondary text-secondary-foreground border-b border-border">
                    <tr>
                      <th className="px-6 py-4 font-bold">المنتج</th>
                      <th className="px-6 py-4 font-bold">السعر</th>
                      <th className="px-6 py-4 font-bold">التصنيف</th>
                      <th className="px-6 py-4 font-bold">الحالة</th>
                      <th className="px-6 py-4 font-bold text-center">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {products?.map(product => (
                      <tr key={product.id} className="hover:bg-background/50 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-secondary overflow-hidden">
                            {product.imageUrl ? <img src={product.imageUrl} className="w-full h-full object-cover" /> : null}
                          </div>
                          <span className="font-bold text-foreground">{product.name}</span>
                        </td>
                        <td className="px-6 py-4 font-bold text-primary">{product.price} ج.م</td>
                        <td className="px-6 py-4 text-muted-foreground">{product.category || '-'}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {product.inStock ? 'متوفر' : 'نفذت الكمية'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center gap-2">
                            <button onClick={() => handleDelete(product.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {products?.length === 0 && (
                      <tr><td colSpan={5} className="text-center py-10 text-muted-foreground font-bold">لا يوجد منتجات حالياً.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl shadow-sm border border-border p-6 mb-6">
              <h2 className="text-2xl font-bold">قائمة الطلبات</h2>
              <p className="text-muted-foreground">تابع طلبات العملاء الجديدة.</p>
            </div>

            {loadingOrders ? (
              <div className="py-20 text-center text-muted-foreground font-bold">جاري تحميل الطلبات...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {orders?.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl border border-border p-6 shadow-sm">
                    <div className="flex justify-between items-start border-b border-border/50 pb-4 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{order.customerName}</h3>
                        <p className="text-muted-foreground">{order.customerPhone}</p>
                      </div>
                      <span className="bg-secondary text-foreground px-3 py-1 rounded-full text-sm font-bold">
                        طلب #{order.id}
                      </span>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-2">العنوان:</p>
                      <p className="font-medium">{order.customerAddress}</p>
                    </div>
                    <div className="bg-background rounded-xl p-4 mb-4 space-y-2">
                      <p className="text-sm font-bold text-muted-foreground mb-2 border-b border-border pb-2">المنتجات:</p>
                      {order.items?.map(item => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.product?.name}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="font-bold text-muted-foreground">الإجمالي:</span>
                      <span className="text-2xl font-black text-primary">{order.total} ج.م</span>
                    </div>
                  </div>
                ))}
                {orders?.length === 0 && (
                  <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-border text-muted-foreground font-bold">لا يوجد طلبات بعد.</div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Product Dialog Overlay */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-border">
              <h3 className="text-2xl font-bold">إضافة منتج جديد</h3>
              <button onClick={() => setIsDialogOpen(false)} className="p-2 text-muted-foreground hover:bg-secondary rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-1.5">اسم المنتج</label>
                  <input {...form.register("name")} className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                  {form.formState.errors.name && <p className="text-sm text-destructive mt-1">{form.formState.errors.name.message}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-bold mb-1.5">الوصف</label>
                  <textarea {...form.register("description")} rows={2} className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1.5">السعر (ج.م)</label>
                    <input type="number" {...form.register("price")} className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                    {form.formState.errors.price && <p className="text-sm text-destructive mt-1">{form.formState.errors.price.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5">التصنيف</label>
                    <input {...form.register("category")} placeholder="مثال: عصائر طازجة" className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1.5">رابط الصورة</label>
                  <input {...form.register("imageUrl")} placeholder="https://..." className="w-full px-4 py-3 text-left dir-ltr rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <input type="checkbox" id="inStock" {...form.register("inStock")} className="w-5 h-5 rounded text-primary focus:ring-primary accent-primary" />
                  <label htmlFor="inStock" className="font-bold text-foreground cursor-pointer">متوفر في المخزون</label>
                </div>

                <div className="pt-6">
                  <button type="submit" disabled={isCreating} className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50">
                    {isCreating ? "جاري الحفظ..." : "حفظ المنتج"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
