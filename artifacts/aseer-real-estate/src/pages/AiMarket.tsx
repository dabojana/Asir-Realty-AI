import { useState } from "react";
import { BrainCircuit, MapPin, TrendingUp, AlertCircle, Building, LineChart as LineChartIcon } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import { useGetMarketReport } from "@workspace/api-client-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { formatCurrency } from "@/lib/utils";

export default function AiMarket() {
  const [selectedCity, setSelectedCity] = useState("أبها");
  
  const { data: report, isLoading } = useGetMarketReport({ city: selectedCity });

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6 border border-primary/20 box-glow">
            <BrainCircuit className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black mb-4">
            المرصد العقاري <span className="text-primary text-glow">الذكي</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            نحلل ملايين البيانات العقارية لنقدم لك صورة واضحة عن اتجاهات السوق في منطقة عسير لمساعدتك على اتخاذ قرارات دقيقة.
          </p>
        </div>

        {/* City Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {["أبها", "خميس مشيط", "بيشة", "النماص"].map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                selectedCity === city 
                  ? "bg-primary text-primary-foreground box-glow border border-primary/50" 
                  : "bg-secondary text-muted-foreground border border-white/10 hover:bg-white/5"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : !report ? (
          <div className="text-center py-20 text-muted-foreground">لا توجد بيانات متاحة لهذه المدينة حالياً.</div>
        ) : (
          <div className="space-y-8">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <GlassCard className="border-t-4 border-t-primary border-x-white/5 border-b-white/5">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-muted-foreground">متوسط سعر المتر</div>
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><TrendingUp className="w-5 h-5" /></div>
                </div>
                <div className="text-3xl font-bold font-display text-white mb-2">
                  {formatCurrency(report.averagePrice)}
                </div>
                <div className={`text-sm flex items-center gap-1 ${report.priceChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {report.priceChange > 0 ? '+' : ''}{report.priceChange}% مقارنة بالربع السابق
                </div>
              </GlassCard>

              <GlassCard className="border-x-white/5 border-b-white/5 border-t-4 border-t-blue-500">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-muted-foreground">العقارات المعروضة</div>
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><Building className="w-5 h-5" /></div>
                </div>
                <div className="text-3xl font-bold font-display text-white mb-2">
                  {report.totalListings.toLocaleString('ar-SA')}
                </div>
                <div className="text-sm text-gray-400">
                  عقار نشط في {report.city}
                </div>
              </GlassCard>

              <GlassCard className="border-x-white/5 border-b-white/5 border-t-4 border-t-purple-500 bg-primary/5">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-primary font-bold">توصية الذكاء الاصطناعي</div>
                  <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500"><AlertCircle className="w-5 h-5" /></div>
                </div>
                <p className="text-sm leading-relaxed text-gray-300 font-medium">
                  "{report.insights[0] || 'السوق مستقر حالياً مع فرص نمو في الأحياء الجديدة.'}"
                </p>
              </GlassCard>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Trend Chart */}
              <GlassCard className="border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold font-display">مؤشر الأسعار التارخي</h3>
                  <LineChartIcon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="h-[300px] w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={report.trends || []}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(149 100% 30%)" stopOpacity={0.5}/>
                          <stop offset="95%" stopColor="hsl(149 100% 30%)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                      <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} />
                      <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} width={80} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: 'rgba(10,15,13,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', textAlign: 'right' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="avgPrice" name="متوسط السعر" stroke="hsl(149 100% 40%)" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              {/* Neighborhoods Bar Chart */}
              <GlassCard className="border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold font-display">متوسط الأسعار حسب الحي</h3>
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="h-[300px] w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={report.neighborhoods || []} layout="vertical" margin={{ top: 0, right: 0, left: 60, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                      <XAxis type="number" stroke="rgba(255,255,255,0.5)" />
                      <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.8)" width={100} tick={{fill: 'rgba(255,255,255,0.8)', fontSize: 12}} />
                      <RechartsTooltip 
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        contentStyle={{ backgroundColor: 'rgba(10,15,13,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', textAlign: 'right' }}
                      />
                      <Bar dataKey="avgPrice" name="متوسط السعر" fill="hsl(149 100% 30%)" radius={[0, 4, 4, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

            </div>

            {/* AI Insights List */}
            <GlassCard className="border-white/5">
              <h3 className="text-xl font-bold font-display mb-6">رؤى الذكاء الاصطناعي المفصلة</h3>
              <div className="space-y-4">
                {report.insights.map((insight, index) => (
                  <div key={index} className="flex gap-4 p-4 rounded-xl bg-secondary/50 border border-white/5">
                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0 box-glow" />
                    <p className="text-gray-300 leading-relaxed">{insight}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

          </div>
        )}
      </div>
    </div>
  );
}
