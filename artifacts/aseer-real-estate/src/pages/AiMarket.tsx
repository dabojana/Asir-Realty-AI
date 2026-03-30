import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BrainCircuit, MapPin, TrendingUp, Building2, Calculator,
  BarChart3, Lightbulb, CheckCircle, Star,
  ArrowUpRight, ArrowDownRight, Home, Wallet
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadarChart,
  PolarGrid, PolarAngleAxis, Radar, Legend
} from "recharts";
import { useGetMarketReport } from "@workspace/api-client-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { formatCurrency } from "@/lib/utils";

const CITIES = ["أبها", "خميس مشيط", "بيشة", "النماص", "محايل عسير", "سراة عبيدة"];

const CITY_COLORS: Record<string, string> = {
  "أبها": "#00A350",
  "خميس مشيط": "#2563EB",
  "بيشة": "#7C3AED",
  "النماص": "#D97706",
  "محايل عسير": "#DC2626",
  "سراة عبيدة": "#0891B2",
};

const TYPE_DATA = [
  { name: "فيلا", value: 35, color: "#00A350" },
  { name: "شقة", value: 28, color: "#2563EB" },
  { name: "أرض", value: 22, color: "#7C3AED" },
  { name: "تجاري", value: 10, color: "#D97706" },
  { name: "مزرعة", value: 5, color: "#0891B2" },
];

const RADAR_FEATURES = [
  { feature: "الموقع", أبها: 90, "خميس مشيط": 82, بيشة: 65 },
  { feature: "العائد", أبها: 85, "خميس مشيط": 78, بيشة: 70 },
  { feature: "النمو", أبها: 88, "خميس مشيط": 75, بيشة: 72 },
  { feature: "الطلب", أبها: 92, "خميس مشيط": 85, بيشة: 60 },
  { feature: "البنية", أبها: 80, "خميس مشيط": 88, بيشة: 55 },
  { feature: "الأمان", أبها: 95, "خميس مشيط": 90, بيشة: 82 },
];

const TABS = [
  { id: "overview", label: "نظرة عامة", icon: BarChart3 },
  { id: "compare", label: "مقارنة المدن", icon: Building2 },
  { id: "calculator", label: "حاسبة التمويل", icon: Calculator },
  { id: "advisor", label: "مستشار الاستثمار", icon: BrainCircuit },
];

function InvestmentGauge({ score }: { score: number }) {
  const angle = -135 + (score / 10) * 270;
  const getColor = (s: number) =>
    s >= 8 ? "#00A350" : s >= 6 ? "#D97706" : "#DC2626";
  const getLabel = (s: number) =>
    s >= 8 ? "ممتاز" : s >= 6 ? "جيد" : "ضعيف";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-24 overflow-hidden">
        <svg viewBox="0 0 160 100" className="w-full h-full">
          <path d="M 20 90 A 60 60 0 0 1 140 90" stroke="#E5E7EB" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path
            d="M 20 90 A 60 60 0 0 1 140 90"
            stroke={getColor(score)}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${(score / 10) * 188} 188`}
          />
          <line
            x1="80" y1="90"
            x2={80 + 45 * Math.cos(((angle - 90) * Math.PI) / 180)}
            y2={90 + 45 * Math.sin(((angle - 90) * Math.PI) / 180)}
            stroke={getColor(score)}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="80" cy="90" r="6" fill={getColor(score)} />
        </svg>
      </div>
      <div className="text-center -mt-2">
        <div className="text-3xl font-black" style={{ color: getColor(score) }}>
          {score}/10
        </div>
        <div className="text-sm font-bold" style={{ color: getColor(score) }}>
          {getLabel(score)}
        </div>
      </div>
    </div>
  );
}

function MortgageCalculator() {
  const [values, setValues] = useState({
    price: 800000,
    downPayment: 20,
    rate: 4.5,
    years: 20,
  });

  const calc = useMemo(() => {
    const principal = values.price * (1 - values.downPayment / 100);
    const monthlyRate = values.rate / 100 / 12;
    const n = values.years * 12;
    const monthly = monthlyRate === 0
      ? principal / n
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    const total = monthly * n;
    const interest = total - principal;
    return {
      monthly: Math.round(monthly),
      total: Math.round(total),
      interest: Math.round(interest),
      principal: Math.round(principal),
      downAmount: Math.round(values.price * values.downPayment / 100),
    };
  }, [values]);

  const pieData = [
    { name: "الدفعة الأولى", value: calc.downAmount, color: "#00A350" },
    { name: "أصل القرض", value: calc.principal, color: "#2563EB" },
    { name: "الفائدة الإجمالية", value: calc.interest, color: "#D97706" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <GlassCard>
        <h3 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          بيانات التمويل
        </h3>
        <div className="space-y-5">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-muted-foreground">سعر العقار</label>
              <span className="text-sm font-black text-foreground">{formatCurrency(values.price)}</span>
            </div>
            <input
              type="range" min={200000} max={5000000} step={50000}
              value={values.price}
              onChange={(e) => setValues(p => ({ ...p, price: +e.target.value }))}
              className="w-full accent-primary h-2 rounded-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>٢٠٠,٠٠٠</span><span>٥,٠٠٠,٠٠٠</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-muted-foreground">الدفعة الأولى</label>
              <span className="text-sm font-black text-foreground">{values.downPayment}% ({formatCurrency(calc.downAmount)})</span>
            </div>
            <input
              type="range" min={10} max={50} step={5}
              value={values.downPayment}
              onChange={(e) => setValues(p => ({ ...p, downPayment: +e.target.value }))}
              className="w-full accent-primary h-2 rounded-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>١٠٪</span><span>٥٠٪</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-muted-foreground">معدل الفائدة السنوي</label>
              <span className="text-sm font-black text-foreground">{values.rate}%</span>
            </div>
            <input
              type="range" min={2} max={8} step={0.25}
              value={values.rate}
              onChange={(e) => setValues(p => ({ ...p, rate: +e.target.value }))}
              className="w-full accent-primary h-2 rounded-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>٢٪</span><span>٨٪</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-muted-foreground">مدة القرض</label>
              <span className="text-sm font-black text-foreground">{values.years} سنة</span>
            </div>
            <input
              type="range" min={5} max={30} step={5}
              value={values.years}
              onChange={(e) => setValues(p => ({ ...p, years: +e.target.value }))}
              className="w-full accent-primary h-2 rounded-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>٥</span><span>٣٠</span>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-4">
        <GlassCard className="bg-primary text-white border-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/80 font-medium">القسط الشهري</span>
            <Wallet className="w-5 h-5 text-white/60" />
          </div>
          <div className="text-4xl font-black">{formatCurrency(calc.monthly)}</div>
          <div className="text-white/70 text-sm mt-1">لمدة {values.years} سنة</div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4">
            <div className="text-xs text-muted-foreground mb-1">إجمالي المدفوعات</div>
            <div className="text-lg font-black text-foreground">{formatCurrency(calc.total)}</div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="text-xs text-muted-foreground mb-1">إجمالي الفائدة</div>
            <div className="text-lg font-black text-orange-600">{formatCurrency(calc.interest)}</div>
          </GlassCard>
        </div>

        <GlassCard>
          <h4 className="text-sm font-bold text-muted-foreground mb-4">توزيع التكاليف</h4>
          <div className="h-[180px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={70} dataKey="value" strokeWidth={2} stroke="white">
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Legend
                  formatter={(val) => <span style={{ color: "#374151", fontSize: 12 }}>{val}</span>}
                />
                <RechartsTooltip
                  formatter={(val: number) => [formatCurrency(val), ""]}
                  contentStyle={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function InvestmentAdvisor() {
  const [form, setForm] = useState({ budget: "1000000", goal: "capital", horizon: "5", risk: "medium" });
  const [result, setResult] = useState<null | { type: string; city: string; score: number; roi: number; advice: string[] }>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const budget = parseInt(form.budget);
    const isLong = form.horizon === "10";
    const isSafe = form.risk === "low";

    const recommendations = {
      capital: { type: "فيلا", city: "أبها", roi: isLong ? 9.2 : 6.8 },
      rental: { type: "شقة", city: "خميس مشيط", roi: isLong ? 8.1 : 7.2 },
      commercial: { type: "محل تجاري", city: "أبها", roi: isLong ? 10.5 : 8.0 },
    };

    const rec = recommendations[form.goal as keyof typeof recommendations] || recommendations.capital;

    setResult({
      type: rec.type,
      city: isSafe ? "أبها" : rec.city,
      score: isSafe ? 8.2 : 9.1,
      roi: rec.roi,
      advice: [
        `بميزانية ${formatCurrency(budget)} يُنصح بالاستثمار في ${rec.type} في ${isSafe ? "أبها" : rec.city}`,
        `العائد المتوقع على الاستثمار: ${rec.roi}% سنوياً خلال ${form.horizon} سنوات`,
        form.goal === "rental" ? "السوق الإيجاري نشط جداً في المنطقة مع نسبة إشغال 87%" : "السوق رأسمالي قوي مع نمو مستدام في الأسعار",
        "أفضل وقت للدخول: الربع الأول من السنة القادمة وفق مؤشرات السوق",
        isSafe ? "مستوى المخاطرة منخفض مع ضمان عائد ثابت" : "مخاطرة معتدلة مع إمكانية عوائد أعلى",
      ],
    });
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <GlassCard>
        <h3 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-primary" />
          معايير الاستثمار
        </h3>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2">الميزانية المتاحة</label>
            <div className="relative">
              <Wallet className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
              <select
                value={form.budget}
                onChange={e => setForm(p => ({ ...p, budget: e.target.value }))}
                className="w-full bg-background border border-border rounded-xl py-2.5 ps-9 pe-3 text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none"
              >
                <option value="300000">٣٠٠,٠٠٠ ر.س</option>
                <option value="500000">٥٠٠,٠٠٠ ر.س</option>
                <option value="1000000">١,٠٠٠,٠٠٠ ر.س</option>
                <option value="2000000">٢,٠٠٠,٠٠٠ ر.س</option>
                <option value="5000000">٥,٠٠٠,٠٠٠ ر.س</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2">هدف الاستثمار</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: "capital", label: "نمو رأسمالي", icon: TrendingUp },
                { val: "rental", label: "عائد إيجاري", icon: Home },
                { val: "commercial", label: "تجاري", icon: Building2 },
              ].map(({ val, label, icon: Icon }) => (
                <button
                  key={val}
                  onClick={() => setForm(p => ({ ...p, goal: val }))}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-bold transition-all ${form.goal === val ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2">المدى الزمني</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: "2", label: "٢ سنوات" },
                { val: "5", label: "٥ سنوات" },
                { val: "10", label: "١٠ سنوات" },
              ].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setForm(p => ({ ...p, horizon: val }))}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${form.horizon === val ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2">تحمّل المخاطرة</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: "low", label: "منخفض", color: "text-green-600" },
                { val: "medium", label: "متوسط", color: "text-orange-500" },
                { val: "high", label: "مرتفع", color: "text-red-500" },
              ].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setForm(p => ({ ...p, risk: val }))}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${form.risk === val ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <GlowButton className="w-full gap-2" onClick={analyze} disabled={loading}>
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                جاري التحليل...
              </>
            ) : (
              <>
                <BrainCircuit className="w-4 h-4" />
                حلل الاستثمار الأمثل
              </>
            )}
          </GlowButton>
        </div>
      </GlassCard>

      <div>
        <AnimatePresence>
          {!result && !loading && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <BrainCircuit className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>أدخل معايير استثمارك<br />لتحليل الفرصة المثلى</p>
              </div>
            </div>
          )}
          {loading && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">الذكاء الاصطناعي يحلل السوق...</p>
              </div>
            </div>
          )}
          {result && !loading && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <GlassCard className="border-primary/20 bg-gradient-to-br from-primary/5 to-emerald-50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-xs text-primary font-bold mb-1">توصية الذكاء الاصطناعي</div>
                    <div className="text-2xl font-black text-foreground">{result.type} في {result.city}</div>
                  </div>
                  <InvestmentGauge score={result.score} />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-primary/10">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">العائد المتوقع</div>
                    <div className="text-xl font-black text-primary">{result.roi}٪ سنوياً</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">تقييم الفرصة</div>
                    <div className="text-xl font-black text-foreground">{result.score}/١٠</div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  رؤى التحليل
                </h4>
                <div className="space-y-2.5">
                  {result.advice.map((a, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function AiMarket() {
  const [selectedCity, setSelectedCity] = useState("أبها");
  const [activeTab, setActiveTab] = useState("overview");

  const { data: report, isLoading } = useGetMarketReport({ city: selectedCity });
  const { data: r2 } = useGetMarketReport({ city: "خميس مشيط" });
  const { data: r3 } = useGetMarketReport({ city: "بيشة" });

  const compareCities = [
    { city: "أبها", data: report },
    { city: "خميس مشيط", data: r2 },
    { city: "بيشة", data: r3 },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gradient-to-b from-emerald-50/30 to-background">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-5 border border-primary/20">
            <BrainCircuit className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black mb-3 text-foreground">
            المرصد العقاري <span className="text-primary">الذكي</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            تحليلات شاملة لسوق العقارات في منطقة عسير مدعومة بالذكاء الاصطناعي
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "bg-white border border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              {/* City Selector */}
              <div className="flex flex-wrap gap-2 justify-center">
                {CITIES.map(city => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    style={selectedCity === city ? { backgroundColor: CITY_COLORS[city], borderColor: CITY_COLORS[city] } : {}}
                    className={`px-5 py-2 rounded-xl font-bold text-sm transition-all border ${
                      selectedCity === city
                        ? "text-white"
                        : "bg-white border-border text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>

              {isLoading ? (
                <div className="flex justify-center py-24">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              ) : !report ? (
                <div className="text-center py-20 text-muted-foreground">لا توجد بيانات متاحة حالياً.</div>
              ) : (
                <>
                  {/* KPI Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      {
                        label: "متوسط سعر العقار",
                        value: formatCurrency(report.averagePrice),
                        change: `+${report.priceChange}٪`,
                        up: true,
                        icon: TrendingUp,
                        color: "text-emerald-600 bg-emerald-50",
                      },
                      {
                        label: "عدد العقارات",
                        value: report.totalListings.toLocaleString("ar-SA"),
                        change: "+١٢ هذا الأسبوع",
                        up: true,
                        icon: Building2,
                        color: "text-blue-600 bg-blue-50",
                      },
                      {
                        label: "مؤشر النمو السنوي",
                        value: `${report.priceChange}٪`,
                        change: "مقارنة بالعام الماضي",
                        up: report.priceChange > 5,
                        icon: BarChart3,
                        color: "text-purple-600 bg-purple-50",
                      },
                      {
                        label: "متوسط أيام البيع",
                        value: "١٨ يوم",
                        change: "انخفض ٣ أيام",
                        up: false,
                        icon: Star,
                        color: "text-orange-600 bg-orange-50",
                      },
                    ].map((kpi, i) => {
                      const Icon = kpi.icon;
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.08 }}
                        >
                          <GlassCard className="p-5">
                            <div className="flex justify-between items-start mb-3">
                              <span className="text-xs text-muted-foreground font-medium leading-tight">{kpi.label}</span>
                              <div className={`p-2 rounded-xl ${kpi.color}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                            </div>
                            <div className="text-2xl font-black text-foreground mb-1">{kpi.value}</div>
                            <div className={`text-xs flex items-center gap-1 ${kpi.up ? "text-emerald-600" : "text-muted-foreground"}`}>
                              {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                              {kpi.change}
                            </div>
                          </GlassCard>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Charts Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Trend Chart */}
                    <GlassCard className="lg:col-span-2">
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="text-lg font-bold font-display text-foreground">مؤشر الأسعار التاريخي</h3>
                        <div className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-bold">
                          {selectedCity}
                        </div>
                      </div>
                      <div className="h-[260px]" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={report.trends || []}>
                            <defs>
                              <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00A350" stopOpacity={0.15} />
                                <stop offset="95%" stopColor="#00A350" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                            <XAxis dataKey="month" tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#9CA3AF", fontSize: 11 }} width={85} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                            <RechartsTooltip
                              contentStyle={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.08)" }}
                              formatter={(v: number) => [formatCurrency(v), "متوسط السعر"]}
                            />
                            <Area type="monotone" dataKey="avgPrice" stroke="#00A350" strokeWidth={2.5} fill="url(#priceGrad)" dot={{ fill: "#00A350", r: 3 }} activeDot={{ r: 5 }} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </GlassCard>

                    {/* Type Distribution */}
                    <GlassCard>
                      <h3 className="text-lg font-bold font-display text-foreground mb-5">توزيع أنواع العقارات</h3>
                      <div className="h-[200px]" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={TYPE_DATA} cx="50%" cy="50%" outerRadius={75} innerRadius={40} dataKey="value" strokeWidth={2} stroke="white">
                              {TYPE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                            </Pie>
                            <RechartsTooltip
                              contentStyle={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12 }}
                              formatter={(v: number) => [`${v}٪`, ""]}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-1.5 mt-2">
                        {TYPE_DATA.map(t => (
                          <div key={t.name} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                              <span className="text-muted-foreground">{t.name}</span>
                            </div>
                            <span className="font-bold text-foreground">{t.value}٪</span>
                          </div>
                        ))}
                      </div>
                    </GlassCard>
                  </div>

                  {/* Neighborhood Prices + AI Insights */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <GlassCard>
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="text-lg font-bold font-display text-foreground">متوسط الأسعار بالأحياء</h3>
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="h-[250px]" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={report.neighborhoods || []} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={false} />
                            <XAxis type="number" tick={{ fill: "#9CA3AF", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                            <YAxis dataKey="name" type="category" tick={{ fill: "#374151", fontSize: 11 }} width={90} axisLine={false} tickLine={false} />
                            <RechartsTooltip
                              cursor={{ fill: "rgba(0,163,80,0.05)" }}
                              contentStyle={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12 }}
                              formatter={(v: number) => [formatCurrency(v), "متوسط السعر"]}
                            />
                            <Bar dataKey="avgPrice" fill="#00A350" radius={[0, 6, 6, 0]} barSize={20} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </GlassCard>

                    <GlassCard>
                      <h3 className="text-lg font-bold font-display text-foreground mb-5 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-primary" />
                        رؤى الذكاء الاصطناعي
                      </h3>
                      <div className="space-y-3">
                        {report.insights.map((insight, i) => (
                          <div key={i} className={`p-3 rounded-xl border-r-4 bg-muted/30 ${i === 0 ? "border-r-primary" : i === 1 ? "border-r-blue-500" : i === 2 ? "border-r-purple-500" : "border-r-orange-500"}`}>
                            <p className="text-sm text-foreground leading-relaxed">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* COMPARE TAB */}
          {activeTab === "compare" && (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              {/* Radar Chart */}
              <GlassCard>
                <h3 className="text-xl font-bold font-display text-foreground mb-6 text-center">مقارنة جودة الاستثمار</h3>
                <div className="h-[380px]" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={RADAR_FEATURES}>
                      <PolarGrid stroke="#E5E7EB" />
                      <PolarAngleAxis dataKey="feature" tick={{ fill: "#374151", fontSize: 12 }} />
                      <Radar name="أبها" dataKey="أبها" stroke="#00A350" fill="#00A350" fillOpacity={0.15} strokeWidth={2} />
                      <Radar name="خميس مشيط" dataKey="خميس مشيط" stroke="#2563EB" fill="#2563EB" fillOpacity={0.1} strokeWidth={2} />
                      <Radar name="بيشة" dataKey="بيشة" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.08} strokeWidth={2} />
                      <Legend formatter={(val) => <span style={{ color: "#374151", fontSize: 13 }}>{val}</span>} />
                      <RechartsTooltip contentStyle={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 12 }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              {/* Comparison Table */}
              <GlassCard>
                <h3 className="text-xl font-bold font-display text-foreground mb-6">مقارنة مفصلة للمدن الرئيسية</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-right py-3 px-4 font-bold text-muted-foreground">المؤشر</th>
                        {compareCities.map(c => (
                          <th key={c.city} className="text-center py-3 px-4 font-bold" style={{ color: CITY_COLORS[c.city] }}>
                            {c.city}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: "متوسط السعر", key: "averagePrice", fmt: (v: number) => formatCurrency(v) },
                        { label: "نمو الأسعار السنوي", key: "priceChange", fmt: (v: number) => `${v}٪` },
                        { label: "عدد العقارات", key: "totalListings", fmt: (v: number) => v.toLocaleString("ar-SA") },
                      ].map(row => (
                        <tr key={row.label} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="py-3 px-4 font-medium text-foreground">{row.label}</td>
                          {compareCities.map(c => {
                            const val = c.data?.[row.key as keyof typeof c.data] as number;
                            const vals = compareCities.map(x => x.data?.[row.key as keyof typeof x.data] as number).filter(Boolean);
                            const isBest = val === Math.max(...vals);
                            return (
                              <td key={c.city} className={`py-3 px-4 text-center font-bold ${isBest ? "text-primary" : "text-foreground"}`}>
                                {val ? row.fmt(val) : "—"}
                                {isBest && <span className="text-xs mr-1 text-primary">★</span>}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                      <tr className="hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-4 font-medium text-foreground">مؤشر الاستثمار</td>
                        {[8.8, 7.5, 6.9].map((score, i) => (
                          <td key={i} className="py-3 px-4 text-center">
                            <InvestmentGauge score={score} />
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* CALCULATOR TAB */}
          {activeTab === "calculator" && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <MortgageCalculator />
            </motion.div>
          )}

          {/* ADVISOR TAB */}
          {activeTab === "advisor" && (
            <motion.div
              key="advisor"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <InvestmentAdvisor />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
