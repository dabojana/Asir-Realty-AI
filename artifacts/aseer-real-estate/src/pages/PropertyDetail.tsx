import { useParams } from "wouter";
import { MapPin, Bed, Bath, Square, Calendar, Heart, Share2, Phone, BrainCircuit, CheckCircle2, AlertTriangle, ChevronRight, Building2, Eye, ArrowLeft } from "lucide-react";
import { useGetProperty, useAnalyzeProperty, useToggleFavorite } from "@workspace/api-client-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function PropertyDetail() {
  const { id } = useParams();
  const propertyId = Number(id);
  const { data: property, isLoading } = useGetProperty(propertyId);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [showAnalysis, setShowAnalysis] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const analyzeMutation = useAnalyzeProperty();
  const toggleFavMutation = useToggleFavorite({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [`/api/properties/${propertyId}`] });
        toast({ title: "تم تحديث المفضلة" });
      },
    },
  });

  const handleAnalyze = () => {
    setShowAnalysis(true);
    analyzeMutation.mutate({ data: { propertyId } });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-[68px] flex justify-center items-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen pt-[68px] flex flex-col justify-center items-center gap-4">
        <h1 className="text-2xl font-bold text-foreground">العقار غير موجود</h1>
        <Link href="/properties">
          <GlowButton variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            العودة للعقارات
          </GlowButton>
        </Link>
      </div>
    );
  }

  const images = property.images?.length
    ? property.images
    : [
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
      ];

  const specs = [
    { icon: Square, label: "المساحة", value: `${property.area} م²` },
    { icon: Bed, label: "غرف النوم", value: property.bedrooms || "–" },
    { icon: Bath, label: "الحمامات", value: property.bathrooms || "–" },
    { icon: Building2, label: "النوع", value: property.type },
  ];

  return (
    <div className="pt-[68px] pb-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl py-8">

        {/* Breadcrumb + actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/properties" className="hover:text-primary transition-colors">العقارات</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-primary">{property.city}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium truncate max-w-[180px]">{property.title}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toggleFavMutation.mutate({ id: propertyId })}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-border hover:border-red-200 hover:bg-red-50 transition-all text-sm font-medium shadow-sm"
            >
              <Heart className={`w-4 h-4 ${property.isFavorited ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
              {property.isFavorited ? "محفوظ" : "حفظ"}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-border hover:border-primary/30 hover:bg-primary/5 transition-all text-sm font-medium shadow-sm">
              <Share2 className="w-4 h-4 text-muted-foreground" />
              مشاركة
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <div className="grid grid-cols-4 gap-3 h-[280px] md:h-[440px]">
            {/* Main image */}
            <div className="col-span-4 md:col-span-3 rounded-2xl overflow-hidden relative group shadow-md">
              <img
                src={images[activeImage]}
                alt={property.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute top-4 start-4 flex gap-2">
                <span className="px-3 py-1.5 font-bold bg-primary text-white rounded-lg text-sm shadow">
                  {property.status}
                </span>
                <span className="px-3 py-1.5 font-bold bg-black/50 text-white rounded-lg text-sm backdrop-blur-sm">
                  {property.type}
                </span>
              </div>
              {property.views && (
                <div className="absolute bottom-4 end-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-sm text-white text-sm font-medium">
                  <Eye className="w-4 h-4" />
                  {property.views} مشاهدة
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-3">
              {images.slice(0, 3).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`flex-1 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? "border-primary shadow-md" : "border-transparent hover:border-primary/30"
                  }`}
                >
                  <img src={img} alt={`صورة ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Main Info ── */}
          <div className="lg:col-span-2 space-y-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight flex-1">
                  {property.title}
                </h1>
                <div className="text-3xl font-display font-black text-primary whitespace-nowrap">
                  {formatCurrency(property.price)}
                  {property.status === "للإيجار" && (
                    <span className="text-base font-normal text-muted-foreground ms-1">/سنة</span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-6">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-primary" />
                  {property.city}{property.district ? `، ${property.district}` : ""}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-primary" />
                  أضيف حديثاً
                </span>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-border shadow-sm text-center"
                  >
                    <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground mb-0.5">{label}</span>
                    <span className="font-bold text-foreground text-sm">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <GlassCard className="border-border/70">
              <h2 className="text-xl font-display font-bold mb-4 text-foreground">وصف العقار</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-[15px]">
                {property.description || "لا يوجد وصف متاح لهذا العقار."}
              </p>
            </GlassCard>

            {/* Features */}
            {property.features && property.features.length > 0 && (
              <GlassCard className="border-border/70">
                <h2 className="text-xl font-display font-bold mb-5 text-foreground">المميزات والخدمات</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-foreground text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-5">

            {/* AI Analysis */}
            <GlassCard className="relative overflow-hidden border-primary/25 shadow-sm bg-gradient-to-br from-primary/4 to-emerald-50/50">
              <div className="absolute top-0 end-0 p-4 opacity-[0.07]">
                <BrainCircuit className="w-28 h-28" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
                    <BrainCircuit className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground">محلل عسير AI</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  احصل على تقييم فوري لسعر العقار ومدى جدوى الاستثمار باستخدام الذكاء الاصطناعي.
                </p>

                {!showAnalysis ? (
                  <GlowButton className="w-full gap-2" onClick={handleAnalyze}>
                    <BrainCircuit className="w-4 h-4" />
                    توليد التقرير الذكي
                  </GlowButton>
                ) : (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="border-t border-primary/15 pt-4 mt-4"
                    >
                      {analyzeMutation.isPending ? (
                        <div className="flex flex-col items-center py-6">
                          <div className="w-10 h-10 rounded-full border-4 border-primary/25 border-t-primary animate-spin mb-3" />
                          <p className="text-sm text-primary animate-pulse">جاري معالجة البيانات...</p>
                        </div>
                      ) : analyzeMutation.isError ? (
                        <div className="text-destructive flex items-center gap-2 text-sm p-3 bg-destructive/8 rounded-xl">
                          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                          حدث خطأ في التحليل
                        </div>
                      ) : analyzeMutation.data ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between bg-muted/60 p-3 rounded-xl border border-border">
                            <span className="text-sm text-muted-foreground">تقييم الاستثمار</span>
                            <span className="text-xl font-black text-primary">{analyzeMutation.data.investmentScore}/10</span>
                          </div>
                          <div className="bg-muted/60 p-3 rounded-xl border border-border">
                            <span className="text-xs text-muted-foreground block mb-1 font-medium">السعر العادل المقدر</span>
                            <span className="text-lg font-bold text-foreground">
                              {analyzeMutation.data.priceEstimate ? formatCurrency(analyzeMutation.data.priceEstimate) : "غير متوفر"}
                            </span>
                            {analyzeMutation.data.priceEstimate && property.price > analyzeMutation.data.priceEstimate && (
                              <p className="text-xs text-destructive mt-1">
                                أعلى من متوسط السوق بنسبة {Math.round(((property.price - analyzeMutation.data.priceEstimate) / analyzeMutation.data.priceEstimate) * 100)}%
                              </p>
                            )}
                            {analyzeMutation.data.priceEstimate && property.price <= analyzeMutation.data.priceEstimate && (
                              <p className="text-xs text-primary mt-1 font-medium">✓ فرصة ممتازة! أقل من متوسط السوق</p>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            <strong className="text-foreground">الخلاصة: </strong>
                            {analyzeMutation.data.summary}
                          </p>
                        </div>
                      ) : null}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </GlassCard>

            {/* Agent Contact */}
            <GlassCard className="border-border/70 shadow-sm">
              <h3 className="text-lg font-display font-bold mb-4 text-foreground">تواصل مع المعلن</h3>
              <div className="flex items-center gap-3 mb-5 p-3 bg-muted/40 rounded-xl border border-border">
                <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg border border-primary/20 flex-shrink-0">
                  {property.agentName?.charAt(0) || "ع"}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm">{property.agentName || "وكيل عقارات عسير"}</h4>
                  <div className="flex items-center gap-1 text-xs text-primary font-medium mt-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    موثق من المنصة
                  </div>
                </div>
              </div>
              <div className="space-y-2.5">
                <GlowButton className="w-full justify-center gap-2 bg-green-600 hover:bg-green-700 border-0 h-11">
                  <Phone className="w-4 h-4" />
                  اتصال مباشر
                </GlowButton>
                <GlowButton variant="outline" className="w-full h-11">
                  إرسال رسالة
                </GlowButton>
              </div>
            </GlassCard>

          </div>
        </div>
      </div>
    </div>
  );
}
