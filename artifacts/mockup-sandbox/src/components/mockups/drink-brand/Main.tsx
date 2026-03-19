export function Main() {
  return (
    <div className="min-h-screen bg-[#f5f9f0] font-['Nunito']">
      {/* Hero Section */}
      <div className="relative w-full min-h-screen overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/__mockup/images/toddler-drinking.png')",
            filter: "brightness(0.88)",
          }}
        />

        {/* Green overlay for freshness feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a4a1e]/30 via-transparent to-[#1a4a1e]/70" />

        {/* Top Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-10 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
              <span className="text-2xl">🍃</span>
            </div>
            <div>
              <h1 className="text-white text-2xl font-black tracking-wide leading-none">PureNature</h1>
              <p className="text-green-200 text-xs font-semibold tracking-widest uppercase">100% Natural Drinks</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="text-white/90 hover:text-white text-sm font-semibold transition-colors">منتجاتنا</a>
            <a href="#" className="text-white/90 hover:text-white text-sm font-semibold transition-colors">عن الشركة</a>
            <a href="#" className="text-white/90 hover:text-white text-sm font-semibold transition-colors">صحة أطفالك</a>
            <button className="bg-[#4caf50] hover:bg-[#388e3c] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg transition-colors">
              اطلب الآن
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-16 pb-32">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-5 py-2 mb-6">
            <span className="text-green-300 text-base">✅</span>
            <span className="text-white text-sm font-bold tracking-wide">بدون مواد حافظة — ١٠٠٪ طبيعي</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-white text-6xl font-black leading-tight mb-4 drop-shadow-lg" style={{fontFamily: "'Nunito', sans-serif", direction: "rtl"}}>
            طبيعي من القلب
            <br />
            <span className="text-[#a5d6a7]">لصحة طفلك</span>
          </h2>

          <p className="text-white/85 text-xl max-w-xl leading-relaxed mb-10 font-medium" style={{direction: "rtl"}}>
            مشروبات طازجة خالية من أي مواد حافظة أو ألوان صناعية،
            <br />
            مصنوعة من أجود الفواكه الطبيعية الكاملة
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 flex-wrap justify-center">
            <button className="bg-[#4caf50] hover:bg-[#388e3c] text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl transition-all hover:scale-105 hover:shadow-2xl">
              🛒 تسوق الآن
            </button>
            <button className="bg-white/20 backdrop-blur-sm border-2 border-white/50 hover:bg-white/30 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105">
              تعرف على منتجاتنا ←
            </button>
          </div>
        </div>

        {/* Trust badges on the bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="bg-white/10 backdrop-blur-md border-t border-white/20 px-10 py-5">
            <div className="flex items-center justify-center gap-12 flex-wrap">
              {[
                { icon: "🚫", label: "بدون مواد حافظة" },
                { icon: "🌿", label: "خالي من الألوان الصناعية" },
                { icon: "🍓", label: "فواكه طبيعية ١٠٠٪" },
                { icon: "👶", label: "آمن للأطفال من سنتين" },
                { icon: "💧", label: "بدون سكر مضاف" },
              ].map((badge) => (
                <div key={badge.label} className="flex items-center gap-2 text-white" style={{direction: "rtl"}}>
                  <span className="text-xl">{badge.icon}</span>
                  <span className="text-sm font-semibold whitespace-nowrap">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="bg-[#f5f9f0] py-20 px-10" style={{direction: "rtl"}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#4caf50] text-sm font-bold tracking-widest uppercase block mb-2">منتجاتنا المميزة</span>
            <h3 className="text-[#1a4a1e] text-4xl font-black mb-3">نكهات تحب الطبيعة</h3>
            <p className="text-gray-500 text-lg">كل قطرة مصنوعة بحب من أجود الفواكه الطازجة</p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {[
              {
                name: "عصير البرتقال الطازج",
                desc: "فيتامين C بشكل طبيعي",
                color: "from-orange-100 to-amber-50",
                border: "border-orange-200",
                accent: "text-orange-600",
                badge: "bg-orange-100 text-orange-700",
                icon: "🍊",
                price: "٢٥ جنيه",
                tag: "الأكثر مبيعاً",
              },
              {
                name: "عصير الفراولة والتوت",
                desc: "غني بمضادات الأكسدة",
                color: "from-pink-100 to-rose-50",
                border: "border-pink-200",
                accent: "text-pink-600",
                badge: "bg-pink-100 text-pink-700",
                icon: "🍓",
                price: "٢٨ جنيه",
                tag: "جديد",
              },
              {
                name: "عصير التفاح الأخضر",
                desc: "يساعد على الهضم الصحي",
                color: "from-green-100 to-lime-50",
                border: "border-green-200",
                accent: "text-green-600",
                badge: "bg-green-100 text-green-700",
                icon: "🍏",
                price: "٢٣ جنيه",
                tag: "صحة الجهاز الهضمي",
              },
            ].map((product) => (
              <div
                key={product.name}
                className={`bg-gradient-to-br ${product.color} border ${product.border} rounded-3xl p-7 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{product.icon}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${product.badge}`}>{product.tag}</span>
                </div>
                <h4 className={`text-xl font-black ${product.accent} mb-1`}>{product.name}</h4>
                <p className="text-gray-500 text-sm mb-5">{product.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 text-xl font-black">{product.price}</span>
                  <button className={`text-sm font-bold px-4 py-2 rounded-full bg-white shadow-sm ${product.accent} hover:shadow-md transition-shadow`}>
                    أضف للسلة +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Us Section */}
      <div className="bg-[#1a4a1e] py-16 px-10" style={{direction: "rtl"}}>
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-white text-3xl font-black mb-3">ليه PureNature؟</h3>
          <p className="text-green-300 mb-12">لأن صحة طفلك تستحق الأفضل</p>
          <div className="grid grid-cols-4 gap-6">
            {[
              { icon: "🔬", title: "معايير صحية عالمية", desc: "معتمدون من هيئة الغذاء والدواء" },
              { icon: "🌱", title: "مكونات عضوية", desc: "من مزارع معتمدة عضوياً" },
              { icon: "❄️", title: "طازج دايماً", desc: "يُحفظ بتقنية التبريد الفوري" },
              { icon: "🤱", title: "آمن للرضع والأطفال", desc: "مناسب من عمر سنتين" },
            ].map((item) => (
              <div key={item.title} className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-white font-bold text-base mb-1">{item.title}</h4>
                <p className="text-green-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#0d2b10] py-8 px-10 text-center" style={{direction: "rtl"}}>
        <p className="text-green-400 text-sm font-semibold">
          © ٢٠٢٦ PureNature — مشروبات طبيعية بدون مواد حافظة | جميع الحقوق محفوظة
        </p>
      </div>
    </div>
  );
}
