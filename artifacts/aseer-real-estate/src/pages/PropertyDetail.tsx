import { useParams } from "wouter";
import { MapPin, Bed, Bath, Square, Calendar, Heart, Share2, Phone, BrainCircuit, CheckCircle2, AlertTriangle, ChevronRight, Building2 } from "lucide-react";
import { useGetProperty, useAnalyzeProperty, useToggleFavorite } from "@workspace/api-client-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function PropertyDetail() {
  const { id } = useParams();
  const propertyId = Number(id);
  const { data: property, isLoading } = useGetProperty(propertyId);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [showAnalysis, setShowAnalysis] = useState(false);
  
  const analyzeMutation = useAnalyzeProperty();
  const toggleFavMutation = useToggleFavorite({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [`/api/properties/${propertyId}`] });
        toast({ title: "تم تحديث المفضلة" });
      }
    }
  });

  const handleAnalyze = () => {
    setShowAnalysis(true);
    analyzeMutation.mutate({ data: { propertyId } });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 flex justify-center items-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen pt-24 flex justify-center items-center flex-col gap-4">
        <h1 className="text-3xl font-bold">العقار غير موجود</h1>
      </div>
    );
  }

  // fallback stock image modern luxury real estate
  const images = property.images?.length 
    ? property.images 
    : ["https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop"];

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>العقارات</span>
            <ChevronRight className="w-4 h-4" />
            <span>{property.city}</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium truncate max-w-[200px]">{property.title}</span>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => toggleFavMutation.mutate({ id: propertyId })}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-white/10 hover:bg-white/5 transition-colors"
            >
              <Heart className={`w-4 h-4 ${property.isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
              حفظ
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-white/10 hover:bg-white/5 transition-colors">
              <Share2 className="w-4 h-4" />
              مشاركة
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10 h-[300px] md:h-[500px]">
          <div className="md:col-span-3 rounded-2xl overflow-hidden relative group">
            <img src={images[0]} alt={property.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-4 start-4 flex gap-2">
              <span className="px-4 py-1.5 font-bold bg-primary text-white rounded-full text-sm shadow-lg">
                {property.status}
              </span>
            </div>
          </div>
          <div className="hidden md:flex flex-col gap-4">
            {images.slice(1, 3).map((img, i) => (
              <div key={i} className="flex-1 rounded-2xl overflow-hidden relative">
                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
            {images.length < 3 && (
              // fallback modern interior
              <div className="flex-1 rounded-2xl overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 leading-tight">{property.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-lg mb-6">
                <span className="flex items-center gap-1"><MapPin className="w-5 h-5 text-primary" /> {property.city}، {property.district}</span>
                <span className="flex items-center gap-1"><Calendar className="w-5 h-5 text-primary" /> أضيف حديثاً</span>
              </div>
              
              <div className="text-4xl font-display font-black text-primary text-glow mb-8">
                {formatCurrency(property.price)}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <GlassCard className="flex flex-col items-center justify-center p-4 border-white/5">
                  <Square className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">المساحة</span>
                  <span className="font-bold">{property.area} م²</span>
                </GlassCard>
                <GlassCard className="flex flex-col items-center justify-center p-4 border-white/5">
                  <Bed className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">غرف النوم</span>
                  <span className="font-bold">{property.bedrooms || '-'}</span>
                </GlassCard>
                <GlassCard className="flex flex-col items-center justify-center p-4 border-white/5">
                  <Bath className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">الحمامات</span>
                  <span className="font-bold">{property.bathrooms || '-'}</span>
                </GlassCard>
                <GlassCard className="flex flex-col items-center justify-center p-4 border-white/5">
                  <Building2 className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground">النوع</span>
                  <span className="font-bold">{property.type === 'villa' ? 'فيلا' : property.type === 'apartment' ? 'شقة' : 'أرض'}</span>
                </GlassCard>
              </div>
            </div>

            {/* Description */}
            <GlassCard className="border-white/5">
              <h2 className="text-2xl font-display font-bold mb-4">وصف العقار</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {property.description || "لا يوجد وصف متاح لهذا العقار."}
              </p>
            </GlassCard>

            {/* Features */}
            {property.features && property.features.length > 0 && (
              <GlassCard className="border-white/5">
                <h2 className="text-2xl font-display font-bold mb-4">المميزات</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* AI Analysis Widget */}
            <GlassCard className="relative overflow-hidden border-primary/40 box-glow bg-primary/5">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <BrainCircuit className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <BrainCircuit className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-display font-bold">محلل عسير AI</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  احصل على تقييم فوري لسعر العقار ومدى جدوى الاستثمار باستخدام خوارزميات الذكاء الاصطناعي المتقدمة.
                </p>
                
                {!showAnalysis ? (
                  <GlowButton className="w-full" onClick={handleAnalyze}>
                    توليد التقرير الذكي
                  </GlowButton>
                ) : (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="border-t border-primary/20 pt-4 mt-4"
                    >
                      {analyzeMutation.isPending ? (
                        <div className="flex flex-col items-center py-6">
                          <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin mb-4" />
                          <p className="text-sm text-primary animate-pulse">جاري معالجة البيانات وتحليل السوق...</p>
                        </div>
                      ) : analyzeMutation.isError ? (
                        <div className="text-red-400 flex items-center gap-2 text-sm p-3 bg-red-400/10 rounded-lg">
                          <AlertTriangle className="w-5 h-5" /> حدث خطأ في التحليل
                        </div>
                      ) : analyzeMutation.data ? (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-white/5">
                            <span className="text-sm text-gray-400">تقييم الاستثمار</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-bold text-primary">{analyzeMutation.data.investmentScore}/10</span>
                            </div>
                          </div>
                          
                          <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                            <span className="text-sm text-gray-400 block mb-1">السعر العادل المقدر</span>
                            <span className="text-lg font-bold text-white">
                              {analyzeMutation.data.priceEstimate ? formatCurrency(analyzeMutation.data.priceEstimate) : "غير متوفر"}
                            </span>
                            {analyzeMutation.data.priceEstimate && property.price > analyzeMutation.data.priceEstimate && (
                              <p className="text-xs text-red-400 mt-1">أعلى من متوسط السوق بنسبة {Math.round(((property.price - analyzeMutation.data.priceEstimate)/analyzeMutation.data.priceEstimate)*100)}%</p>
                            )}
                            {analyzeMutation.data.priceEstimate && property.price <= analyzeMutation.data.priceEstimate && (
                              <p className="text-xs text-primary mt-1">فرصة ممتازة! أقل أو يساوي متوسط السوق</p>
                            )}
                          </div>

                          <div className="text-sm text-gray-300">
                            <strong>الخلاصة: </strong>{analyzeMutation.data.summary}
                          </div>
                        </div>
                      ) : null}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </GlassCard>

            {/* Agent Contact */}
            <GlassCard className="border-white/5">
              <h3 className="text-xl font-display font-bold mb-4">تواصل مع المعلن</h3>
              <div className="flex items-center gap-4 mb-6 p-4 bg-secondary rounded-xl">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-lg border border-primary/30">
                  {property.agentName?.charAt(0) || "ع"}
                </div>
                <div>
                  <h4 className="font-bold">{property.agentName || "وكيل عقارات عسير"}</h4>
                  <p className="text-sm text-muted-foreground">موثق من المنصة</p>
                </div>
              </div>
              <div className="space-y-3">
                <GlowButton className="w-full flex justify-center gap-2 text-lg h-12 bg-green-600 hover:bg-green-700 border-green-500">
                  <Phone className="w-5 h-5" />
                  اتصال
                </GlowButton>
                <GlowButton variant="secondary" className="w-full">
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
