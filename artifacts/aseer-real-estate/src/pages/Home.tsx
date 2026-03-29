import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, BrainCircuit, ShieldCheck, Map, TrendingUp, Home as HomeIcon } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { useState } from "react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchCity, setSearchCity] = useState("");
  
  const { data, isLoading } = useListProperties({ limit: 3 });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity) {
      setLocation(`/properties?city=${encodeURIComponent(searchCity)}`);
    } else {
      setLocation("/properties");
    }
  };

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,163,80,0.15)_0%,transparent_70%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/30 text-primary font-bold text-sm mb-6 box-glow">
                مستقبل العقارات في عسير
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-black mb-6 leading-tight">
                اكتشف عقارك المثالي <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-emerald-300 text-glow">
                  بذكاء اصطناعي
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                منصة عقارات عسير الأولى التي تدمج قوة الذكاء الاصطناعي مع البيانات الحقيقية للسوق لتقديم أفضل التوصيات العقارية في أبها، خميس مشيط، ومناطق عسير.
              </p>
            </motion.div>

            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSearch}
              className="glass-panel p-3 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-3 max-w-3xl mx-auto relative overflow-hidden"
            >
              <div className="absolute inset-0 border border-primary/20 rounded-2xl md:rounded-full pointer-events-none animate-pulse" />
              <div className="flex-1 flex items-center w-full px-4 h-12">
                <Map className="w-5 h-5 text-muted-foreground ms-2" />
                <input 
                  type="text" 
                  placeholder="ابحث عن مدينة (أبها، خميس مشيط...)" 
                  className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground focus:ring-0"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                />
              </div>
              <div className="hidden md:block w-px h-8 bg-white/10 mx-2" />
              <div className="flex-1 flex items-center w-full px-4 h-12">
                <HomeIcon className="w-5 h-5 text-muted-foreground ms-2" />
                <select className="w-full bg-transparent border-none outline-none text-foreground focus:ring-0 appearance-none cursor-pointer">
                  <option value="" className="bg-secondary text-foreground">جميع العقارات</option>
                  <option value="villa" className="bg-secondary text-foreground">فيلا</option>
                  <option value="apartment" className="bg-secondary text-foreground">شقة</option>
                  <option value="land" className="bg-secondary text-foreground">أرض</option>
                </select>
              </div>
              <GlowButton type="submit" className="w-full md:w-auto md:min-w-[120px] rounded-xl md:rounded-full h-12">
                <Search className="w-5 h-5 ms-2" />
                بحث
              </GlowButton>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="text-center group hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:box-glow transition-all duration-500 border border-primary/20">
                <BrainCircuit className="w-8 h-8 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">تحليل بالذكاء الاصطناعي</h3>
              <p className="text-muted-foreground">احصل على تقييمات دقيقة لأسعار العقارات وفرص الاستثمار المستقبلية في عسير مبنية على خوارزميات متقدمة.</p>
            </GlassCard>
            
            <GlassCard className="text-center group hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-500 border border-blue-500/20">
                <ShieldCheck className="w-8 h-8 text-blue-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">عقارات موثوقة</h3>
              <p className="text-muted-foreground">جميع العقارات المعروضة يتم التحقق منها ومن ملكيتها لضمان تجربة شراء آمنة وخالية من المتاعب.</p>
            </GlassCard>

            <GlassCard className="text-center group hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-500 border border-purple-500/20">
                <TrendingUp className="w-8 h-8 text-purple-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">تقارير السوق</h3>
              <p className="text-muted-foreground">تابع اتجاهات أسعار العقارات في مدن وأحياء عسير المختلفة لاتخاذ قرارات استثمارية صائبة.</p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-secondary/30 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 start-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">عقارات مميزة في <span className="text-primary text-glow">عسير</span></h2>
              <p className="text-muted-foreground max-w-2xl">اخترنا لك بعناية أفضل العقارات المتوفرة حالياً في السوق بتوصيات من نظام الذكاء الاصطناعي الخاص بنا.</p>
            </div>
            <Link href="/properties">
              <GlowButton variant="outline" className="hidden sm:flex">تصفح الكل</GlowButton>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-[400px] rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data?.properties?.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
          
          <div className="mt-10 text-center sm:hidden">
            <Link href="/properties">
              <GlowButton variant="outline" className="w-full">تصفح الكل</GlowButton>
            </Link>
          </div>
        </div>
      </section>
      
      {/* AI Promo CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <GlassCard className="relative overflow-hidden p-8 md:p-16 border-primary/30">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
            <div className="absolute -top-24 -start-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/50 text-primary text-sm font-bold mb-6">
                  <BrainCircuit className="w-4 h-4" />
                  ميزة حصرية
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                  استثمر بذكاء مع <br/>
                  <span className="text-primary">محلل السوق AI</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  لا تعتمد على التخمين. نظامنا المدعوم بالذكاء الاصطناعي يحلل آلاف نقاط البيانات ليخبرك بالسعر الحقيقي للعقار، وتوقعات النمو، وتقييم الاستثمار في ثوانٍ معدودة.
                </p>
                <Link href="/market">
                  <GlowButton className="text-lg px-8">جرب التحليل الآن</GlowButton>
                </Link>
              </div>
              <div className="relative">
                {/* Abstract tech data visualization representation */}
                <div className="aspect-square max-w-md mx-auto relative">
                  <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="absolute inset-4 border-2 border-dashed border-primary/40 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                  <div className="absolute inset-12 border-2 border-blue-500/30 rounded-full animate-[spin_20s_linear_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <GlassCard className="w-3/4 h-3/4 rounded-full flex flex-col items-center justify-center border-primary/50 shadow-[0_0_50px_rgba(0,163,80,0.2)]">
                      <div className="text-4xl font-bold text-primary mb-2 text-glow">98%</div>
                      <div className="text-sm text-muted-foreground text-center px-4">دقة توقعات الأسعار في منطقة عسير</div>
                    </GlassCard>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
