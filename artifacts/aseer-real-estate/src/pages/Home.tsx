import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Search, BrainCircuit, ShieldCheck, TrendingUp, Home as HomeIcon,
  MapPin, DollarSign, Building2, Star, CheckCircle, ArrowLeft,
  Sparkles, ArrowUpRight, Award, Zap
} from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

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
    { label: "عقار مسجل", value: "١٢٠٠+", icon: Building2, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-100" },
    { label: "مدينة مغطاة", value: "٦", icon: MapPin, color: "text-blue-600", bg: "bg-blue-50 border-blue-100" },
    { label: "صفقة مكتملة", value: "٨٠٠+", icon: CheckCircle, color: "text-purple-600", bg: "bg-purple-50 border-purple-100" },
    { label: "دقة الذكاء الاصطناعي", value: "٩٨٪", icon: BrainCircuit, color: "text-amber-600", bg: "bg-amber-50 border-amber-100" },
  ];

  const features = [
    {
      icon: BrainCircuit,
      title: "تحليل ذكاء اصطناعي",
      description: "تقييم فوري لأسعار العقارات وتوقعات النمو المستقبلي بناءً على بيانات السوق الحقيقية في عسير.",
      gradient: "from-emerald-500 to-emerald-600",
      tag: "مميزة",
      tagColor: "bg-emerald-500",
    },
    {
      icon: ShieldCheck,
      title: "عقارات موثوقة",
      description: "جميع العقارات يتم التحقق منها ومن صكوكها قبل النشر لضمان أعلى مستويات الأمان.",
      gradient: "from-blue-500 to-blue-600",
      tag: null,
      tagColor: "",
    },
    {
      icon: TrendingUp,
      title: "تقارير السوق",
      description: "تحليل دوري لاتجاهات الأسعار في مدن وأحياء عسير لاتخاذ قرارات استثمارية صائبة.",
      gradient: "from-purple-500 to-purple-600",
      tag: null,
      tagColor: "",
    },
  ];

  const quickTags = [
    { label: "فيلا في أبها", city: "أبها", type: "فيلا" },
    { label: "شقة خميس مشيط", city: "خميس مشيط", type: "شقة" },
    { label: "أرض للاستثمار", type: "أرض" },
    { label: "إيجار في النماص", city: "النماص", status: "للإيجار" },
  ];

  return (
    <div className="pb-16">
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center pt-[68px] overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 section-pattern opacity-60" />
        
        {/* Blobs */}
        <div className="absolute top-0 end-0 w-[700px] h-[700px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 start-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-100/50 to-transparent rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm mb-8 shadow-sm">
                <Sparkles className="w-4 h-4 fill-primary/50" />
                منصة عقارات عسير الأولى بتقنية الذكاء الاصطناعي
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp} custom={1} initial="hidden" animate="show"
              className="text-5xl md:text-7xl font-display font-black mb-5 leading-tight text-foreground"
            >
              اكتشف عقارك المثالي
              <br />
              <span className="gradient-text">بذكاء اصطناعي</span>
            </motion.h1>

            <motion.p
              variants={fadeUp} custom={2} initial="hidden" animate="show"
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              أبها، خميس مشيط، بيشة، والنماص — اعثر على أفضل العقارات مع تحليل ذكي فوري للأسعار والاستثمار.
            </motion.p>

            {/* Search form */}
            <motion.form
              variants={fadeUp} custom={3} initial="hidden" animate="show"
              onSubmit={handleSearch}
              className="bg-white rounded-2xl shadow-2xl shadow-black/10 border border-border p-5 max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                {[
                  {
                    key: "city", label: "المدينة", icon: MapPin,
                    options: [["", "كل المدن"], ["أبها", "أبها"], ["خميس مشيط", "خميس مشيط"], ["بيشة", "بيشة"], ["النماص", "النماص"], ["محايل عسير", "محايل عسير"], ["سراة عبيدة", "سراة عبيدة"]],
                  },
                  {
                    key: "type", label: "نوع العقار", icon: Building2,
                    options: [["", "كل الأنواع"], ["فيلا", "فيلا"], ["شقة", "شقة"], ["أرض", "أرض"], ["محل تجاري", "محل تجاري"], ["مزرعة", "مزرعة"]],
                  },
                  {
                    key: "status", label: "الحالة", icon: HomeIcon,
                    options: [["", "بيع وإيجار"], ["للبيع", "للبيع فقط"], ["للإيجار", "للإيجار فقط"]],
                  },
                  {
                    key: "maxPrice", label: "الميزانية القصوى", icon: DollarSign,
                    options: [["", "بلا حد"], ["500000", "٥٠٠,٠٠٠ ر.س"], ["1000000", "١,٠٠٠,٠٠٠ ر.س"], ["2000000", "٢,٠٠٠,٠٠٠ ر.س"], ["5000000", "٥,٠٠٠,٠٠٠ ر.س"]],
                  },
                ].map(({ key, label, icon: Icon, options }) => (
                  <div key={key}>
                    <label className="block text-xs font-bold text-muted-foreground mb-1.5 text-start">{label}</label>
                    <div className="relative">
                      <Icon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
                      <select
                        value={searchForm[key as keyof typeof searchForm]}
                        onChange={(e) => setSearchForm(p => ({ ...p, [key]: e.target.value }))}
                        className="w-full bg-muted/40 border border-border rounded-xl py-2.5 ps-9 pe-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer text-foreground"
                      >
                        {options.map(([val, opt]) => <option key={val} value={val}>{opt}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <GlowButton type="submit" className="w-full h-12 text-base rounded-xl gap-2 shadow-lg shadow-primary/20">
                <Search className="w-5 h-5" />
                ابحث الآن عن عقارك المثالي
              </GlowButton>
            </motion.form>

            {/* Quick tags */}
            <motion.div
              variants={fadeUp} custom={4} initial="hidden" animate="show"
              className="flex flex-wrap gap-2 justify-center mt-5"
            >
              {quickTags.map((tag) => (
                <button
                  key={tag.label}
                  onClick={() => {
                    const p = new URLSearchParams();
                    if (tag.city) p.set("city", tag.city);
                    if (tag.type) p.set("type", tag.type);
                    if (tag.status) p.set("status", tag.status);
                    setLocation(`/properties?${p}`);
                  }}
                  className="px-3.5 py-1.5 rounded-full text-sm text-muted-foreground hover:text-primary bg-white border border-border hover:border-primary/40 hover:bg-primary/5 transition-all shadow-sm"
                >
                  {tag.label}
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }}
                  className="text-center"
                >
                  <div className={`w-12 h-12 rounded-2xl ${stat.bg} border flex items-center justify-center mx-auto mb-3 shadow-sm`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-black font-display text-foreground mb-0.5">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Features ─────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50/80">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary text-sm font-bold mb-3 flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" />
              ما يميزنا
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              لماذا <span className="text-primary">عقارات عسير؟</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
              نجمع بين خبرة السوق المحلي وأحدث تقنيات الذكاء الاصطناعي لتجربة عقارية لا مثيل لها.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }}
                >
                  <GlassCard className="relative overflow-hidden border-border hover:border-primary/25 hover:shadow-lg hover:shadow-primary/8 transition-all duration-300 group cursor-pointer h-full card-lift">
                    {feature.tag && (
                      <span className={`absolute top-4 end-4 px-2.5 py-0.5 ${feature.tagColor} text-white text-xs font-bold rounded-full`}>
                        {feature.tag}
                      </span>
                    )}
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold font-display mb-3 text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-[15px]">{feature.description}</p>
                    <div className="mt-5 flex items-center gap-1.5 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      اكتشف المزيد <ArrowLeft className="w-4 h-4" />
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Featured Properties ──────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="text-primary text-sm font-bold mb-2 flex items-center gap-2">
                <Star className="w-4 h-4 fill-primary" />
                عقارات مختارة بعناية
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                أبرز عقارات <span className="text-primary">عسير</span>
              </h2>
            </motion.div>
            <Link href="/properties">
              <GlowButton variant="outline" size="sm" className="hidden sm:flex gap-2">
                تصفح الكل
                <ArrowLeft className="w-4 h-4" />
              </GlowButton>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-[380px] rounded-2xl skeleton-shimmer" />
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

      {/* ─── AI CTA ───────────────────────────────────────────── */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="bg-gradient-to-br from-primary via-emerald-700 to-emerald-800 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden"
          >
            {/* Pattern */}
            <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)", backgroundSize: "24px 24px" }} />
            <div className="absolute -top-24 -end-24 w-80 h-80 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -start-12 w-64 h-64 bg-white/10 rounded-full blur-2xl" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white text-sm font-bold mb-6 backdrop-blur-sm border border-white/20">
                  <BrainCircuit className="w-4 h-4" />
                  تقنية الذكاء الاصطناعي
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 leading-tight">
                  استثمر بذكاء مع محلل السوق AI
                </h2>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  يحلل نظامنا آلاف البيانات ويخبرك بالسعر العادل للعقار، وتوقعات النمو، ومؤشر الاستثمار في ثوانٍ.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {["تقييم فوري للسعر", "مؤشر الاستثمار", "توقعات النمو", "تحليل الحي"].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-white/90">
                      <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <Link href="/market">
                  <GlowButton className="bg-white text-primary hover:bg-white/95 text-base px-8 gap-2 shadow-xl">
                    <BrainCircuit className="w-5 h-5" />
                    جرب التحليل مجاناً
                  </GlowButton>
                </Link>
              </div>

              {/* Mock AI report card */}
              <div className="bg-white/12 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
                <div className="text-xs text-white/60 font-bold mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  نتيجة التحليل — فيلا في أبها
                </div>
                <div className="space-y-4">
                  {[
                    { label: "تقدير السعر", value: "١,٨٥٠,٠٠٠ ر.س", valueClass: "text-white font-black" },
                    { label: "توقع النمو السنوي", value: "↑ ٨.٥٪", valueClass: "text-green-300 font-bold" },
                    { label: "التوصية", value: "استثمار ممتاز ✓", valueClass: "text-green-300 font-bold" },
                  ].map(({ label, value, valueClass }) => (
                    <div key={label} className="flex justify-between items-center text-sm border-b border-white/10 pb-3 last:border-0 last:pb-0">
                      <span className="text-white/70">{label}</span>
                      <span className={valueClass}>{value}</span>
                    </div>
                  ))}
                  <div className="pt-1">
                    <div className="flex justify-between text-xs text-white/60 mb-1.5">
                      <span>مؤشر الاستثمار</span>
                      <span className="font-bold text-white">٨.٨/١٠</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "88%" }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-green-400 to-emerald-300 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Cities trust bar ────────────────────────────────── */}
      <section className="py-10 bg-white border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm mb-5 font-medium">يثق بنا أكثر من ٥,٠٠٠ عميل في منطقة عسير</p>
          <div className="flex justify-center items-center gap-6 flex-wrap">
            {["أبها", "خميس مشيط", "بيشة", "النماص", "محايل عسير", "سراة عبيدة"].map((city) => (
              <div key={city} className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors cursor-default">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span className="text-sm font-medium">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp float */}
      <a
        href="https://wa.me/966500000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 start-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-xl hover:shadow-2xl shadow-green-500/30 flex items-center justify-center transition-all hover:scale-110"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
