import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, BrainCircuit, ShieldCheck, TrendingUp, Home as HomeIcon, MapPin, DollarSign, Building2, Star, CheckCircle, Users, ArrowLeft, Sparkles } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { useState } from "react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchForm, setSearchForm] = useState({ city: "", type: "", status: "", maxPrice: "" });
  
  const { data, isLoading } = useListProperties({ limit: 6 });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchForm.city) params.set("city", searchForm.city);
    if (searchForm.type) params.set("type", searchForm.type);
    if (searchForm.status) params.set("status", searchForm.status);
    if (searchForm.maxPrice) params.set("maxPrice", searchForm.maxPrice);
    setLocation(`/properties?${params.toString()}`);
  };

  const stats = [
    { label: "عقار مسجل", value: "١٢٠٠+", icon: Building2, color: "text-emerald-600 bg-emerald-50" },
    { label: "مدينة مغطاة", value: "٦", icon: MapPin, color: "text-blue-600 bg-blue-50" },
    { label: "صفقة مكتملة", value: "٨٠٠+", icon: CheckCircle, color: "text-purple-600 bg-purple-50" },
    { label: "دقة الذكاء الاصطناعي", value: "٩٨٪", icon: BrainCircuit, color: "text-orange-600 bg-orange-50" },
  ];

  const features = [
    {
      icon: BrainCircuit,
      title: "تحليل ذكاء اصطناعي",
      description: "تقييم فوري لأسعار العقارات وتوقعات النمو المستقبلي بناءً على بيانات السوق الحقيقية في عسير.",
      color: "bg-emerald-500",
      tag: "مميزة"
    },
    {
      icon: ShieldCheck,
      title: "عقارات موثوقة",
      description: "جميع العقارات يتم التحقق منها ومن صكوكها قبل النشر لضمان أعلى مستويات الأمان.",
      color: "bg-blue-500",
      tag: null
    },
    {
      icon: TrendingUp,
      title: "تقارير السوق",
      description: "تحليل دوري لاتجاهات الأسعار في مدن وأحياء عسير لاتخاذ قرارات استثمارية صائبة.",
      color: "bg-purple-500",
      tag: null
    },
  ];

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center pt-20 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
        {/* Decorative elements */}
        <div className="absolute top-0 end-0 w-[600px] h-[600px] bg-emerald-100/60 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 start-0 w-[400px] h-[400px] bg-green-100/40 rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize: "40px 40px"}} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm mb-8">
                <Sparkles className="w-4 h-4" />
                منصة عقارات عسير الأولى بتقنية الذكاء الاصطناعي
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-black mb-6 leading-tight text-foreground">
                اكتشف عقارك المثالي{" "}
                <span className="text-primary">
                  بذكاء اصطناعي
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                أبها، خميس مشيط، بيشة، والنماص - اعثر على أفضل العقارات مع تحليل ذكي فوري للأسعار والاستثمار.
              </p>
            </motion.div>

            {/* Advanced Search Bar */}
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSearch}
              className="bg-white rounded-2xl shadow-2xl shadow-primary/10 border border-primary/15 p-4 max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <div className="relative">
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5 text-start">المدينة</label>
                  <div className="relative">
                    <MapPin className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <select
                      value={searchForm.city}
                      onChange={(e) => setSearchForm(p => ({...p, city: e.target.value}))}
                      className="w-full bg-muted/50 border border-border rounded-xl py-2.5 ps-9 pe-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer"
                    >
                      <option value="">كل المدن</option>
                      <option value="أبها">أبها</option>
                      <option value="خميس مشيط">خميس مشيط</option>
                      <option value="بيشة">بيشة</option>
                      <option value="النماص">النماص</option>
                      <option value="محايل عسير">محايل عسير</option>
                      <option value="سراة عبيدة">سراة عبيدة</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5 text-start">نوع العقار</label>
                  <div className="relative">
                    <Building2 className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <select
                      value={searchForm.type}
                      onChange={(e) => setSearchForm(p => ({...p, type: e.target.value}))}
                      className="w-full bg-muted/50 border border-border rounded-xl py-2.5 ps-9 pe-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer"
                    >
                      <option value="">كل الأنواع</option>
                      <option value="فيلا">فيلا</option>
                      <option value="شقة">شقة</option>
                      <option value="أرض">أرض</option>
                      <option value="محل تجاري">محل تجاري</option>
                      <option value="مزرعة">مزرعة</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5 text-start">الحالة</label>
                  <div className="relative">
                    <HomeIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <select
                      value={searchForm.status}
                      onChange={(e) => setSearchForm(p => ({...p, status: e.target.value}))}
                      className="w-full bg-muted/50 border border-border rounded-xl py-2.5 ps-9 pe-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer"
                    >
                      <option value="">بيع وإيجار</option>
                      <option value="للبيع">للبيع فقط</option>
                      <option value="للإيجار">للإيجار فقط</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5 text-start">الميزانية القصوى</label>
                  <div className="relative">
                    <DollarSign className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <select
                      value={searchForm.maxPrice}
                      onChange={(e) => setSearchForm(p => ({...p, maxPrice: e.target.value}))}
                      className="w-full bg-muted/50 border border-border rounded-xl py-2.5 ps-9 pe-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer"
                    >
                      <option value="">بلا حد</option>
                      <option value="500000">٥٠٠,٠٠٠ ر.س</option>
                      <option value="1000000">١,٠٠٠,٠٠٠ ر.س</option>
                      <option value="2000000">٢,٠٠٠,٠٠٠ ر.س</option>
                      <option value="5000000">٥,٠٠٠,٠٠٠ ر.س</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <GlowButton type="submit" className="w-full h-12 text-base rounded-xl gap-2">
                <Search className="w-5 h-5" />
                ابحث الآن عن عقارك المثالي
              </GlowButton>
            </motion.form>

            {/* Quick tags */}
            <div className="flex flex-wrap gap-2 justify-center mt-5">
              {["فيلا في أبها", "شقة خميس مشيط", "أرض للاستثمار", "إيجار في النماص"].map(tag => (
                <button
                  key={tag}
                  onClick={() => setLocation(`/properties?city=${tag.split(" ").slice(-1)[0]}`)}
                  className="px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-primary bg-white/80 border border-border hover:border-primary/30 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-3xl font-black font-display text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              لماذا <span className="text-primary">عقارات عسير؟</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">نجمع بين خبرة السوق المحلي وأحدث تقنيات الذكاء الاصطناعي لتجربة عقارية لا مثيل لها.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard className="relative overflow-hidden border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/8 transition-all duration-300 group cursor-pointer h-full">
                    {feature.tag && (
                      <span className="absolute top-4 end-4 px-2 py-0.5 bg-primary text-white text-xs font-bold rounded-full">{feature.tag}</span>
                    )}
                    <div className={`w-12 h-12 ${feature.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold font-display mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="text-primary text-sm font-bold mb-2 flex items-center gap-2">
                <Star className="w-4 h-4 fill-primary" />
                عقارات مختارة بعناية
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                أبرز عقارات <span className="text-primary">عسير</span>
              </h2>
            </div>
            <Link href="/properties">
              <GlowButton variant="outline" size="sm" className="hidden sm:flex gap-2">
                تصفح الكل
                <ArrowLeft className="w-4 h-4" />
              </GlowButton>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-[380px] rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.properties?.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/properties">
              <GlowButton variant="outline" className="w-full">عرض جميع العقارات</GlowButton>
            </Link>
          </div>
        </div>
      </section>
      
      {/* AI CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-primary to-emerald-700 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "30px 30px"}} />
            <div className="absolute -top-20 -end-20 w-72 h-72 bg-white/10 rounded-full" />
            <div className="absolute -bottom-10 -start-10 w-48 h-48 bg-white/10 rounded-full" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white text-sm font-bold mb-6 backdrop-blur-sm">
                  <BrainCircuit className="w-4 h-4" />
                  تقنية الذكاء الاصطناعي
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                  استثمر بذكاء مع محلل السوق AI
                </h2>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  يحلل نظامنا آلاف البيانات ويخبرك بالسعر العادل للعقار، وتوقعات النمو، ومؤشر الاستثمار في ثوانٍ.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {["تقييم فوري للسعر", "مؤشر الاستثمار", "توقعات النمو", "تحليل الحي"].map(f => (
                    <div key={f} className="flex items-center gap-1.5 text-sm text-white/90">
                      <CheckCircle className="w-4 h-4 text-white" />
                      {f}
                    </div>
                  ))}
                </div>
                <Link href="/market">
                  <GlowButton className="bg-white text-primary hover:bg-white/90 text-base px-8 gap-2">
                    <BrainCircuit className="w-5 h-5" />
                    جرب التحليل مجاناً
                  </GlowButton>
                </Link>
              </div>
              
              <div className="relative">
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-xs text-white/70 font-bold mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    نتيجة التحليل - فيلا في أبها
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/80">تقدير السعر</span>
                      <span className="font-black text-white">١,٨٥٠,٠٠٠ ر.س</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/80">مؤشر الاستثمار</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full w-[88%] bg-green-400 rounded-full" />
                        </div>
                        <span className="font-bold text-white">٨.٨/١٠</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/80">توقع النمو</span>
                      <span className="font-bold text-green-300">↑ ٨.٥٪ سنوياً</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/80">التوصية</span>
                      <span className="font-bold text-green-300">استثمار ممتاز ✓</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners / Trust section */}
      <section className="py-12 bg-white border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm mb-6 font-medium">يثق بنا أكثر من ٥,٠٠٠ عميل في منطقة عسير</p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {["أبها", "خميس مشيط", "بيشة", "النماص", "محايل عسير", "سراة عبيدة"].map(city => (
              <div key={city} className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-medium">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/966500000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 start-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-xl hover:shadow-2xl shadow-green-500/30 flex items-center justify-center transition-all hover:scale-110"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}