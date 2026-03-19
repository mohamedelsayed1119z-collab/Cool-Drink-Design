import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Navbar } from "@/components/Navbar";
import Home from "@/pages/Home";
import Cart from "@/pages/Cart";
import Admin from "@/pages/Admin";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-black text-primary mb-4">٤٠٤</h1>
      <p className="text-2xl font-bold text-foreground mb-6">الصفحة غير موجودة</p>
      <a href="/" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary/90 transition-colors shadow-lg">
        العودة للرئيسية
      </a>
    </div>
  );
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/cart" component={Cart} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Footer */}
      <footer className="bg-[#0f2c12] text-green-100 py-10 text-center border-t-4 border-primary">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-black text-white mb-2">بيورنيتشر</h2>
          <p className="text-sm text-green-300 font-semibold mb-6">طبيعي من القلب لصحة طفلك</p>
          <p className="text-xs text-green-400">© {new Date().getFullYear()} بيورنيتشر. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
