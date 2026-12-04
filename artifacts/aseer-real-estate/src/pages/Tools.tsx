import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Home,
  Info,
  Percent,
  RotateCcw,
  Wallet,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { formatCurrency } from "@/lib/utils";

type ToolKey = "yield" | "compare" | "checklist";

const tools: { id: ToolKey; title: string; summary: string; icon: typeof Percent }[] = [
  { id: "yield", title: "حاسبة العائد الإيجاري", summary: "اعرف العائد الإجمالي والصافي للعقار قبل الاستثمار.", icon: Percent },
  { id: "compare", title: "شراء أم استئجار؟", summary: "قارن التدفقات النقدية المتوقعة وفق أرقامك.", icon: Home },
  { id: "checklist", title: "قائمة معاينة العقار", summary: "لا تنسَ النقاط المهمة عند زيارة العقار.", icon: ClipboardCheck },
];

const checklistItems = [
  { id: "location", label: "الموقع والطرق وسهولة الوصول" },
  { id: "structure", label: "حالة الجدران والأسقف والتشققات" },
  { id: "water", label: "آثار الرطوبة أو تسرب المياه" },
  { id: "utilities", label: "الكهرباء والسباكة وضغط المياه" },
  { id: "light", label: "الإضاءة الطبيعية والتهوية" },
  { id: "noise", label: "مستوى الضوضاء والخصوصية" },
  { id: "services", label: "المواقف والخدمات القريبة" },
  { id: "documents", label: "الوثائق والصك ومطابقة البيانات" },
  { id: "costs", label: "تكاليف الصيانة والخدمات المتوقعة" },
];

function readInitialTool(): ToolKey {
  const requested = new URLSearchParams(window.location.search).get("tool");
  return tools.some((tool) => tool.id === requested) ? (requested as ToolKey) : "yield";
}

function numberField(
  value: string,
  onChange: (value: string) => void,
  label: string,
  testId: string,
  suffix: string,
  minimum = 0,
) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-foreground">{label}</span>
      <span className="relative block">
        <input
          data-testid={testId}
          type="number"
          min={minimum}
          step={minimum === 1 ? 1 : "any"}
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-xl border border-border bg-white px-4 py-3 pe-14 text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
        <span className="absolute end-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">{suffix}</span>
      </span>
    </label>
  );
}

export default function Tools() {
  const [activeTool, setActiveTool] = useState<ToolKey>(readInitialTool);
  const [propertyPrice, setPropertyPrice] = useState("950000");
  const [annualRent, setAnnualRent] = useState("78000");
  const [annualExpenses, setAnnualExpenses] = useState("9000");
  const [buyPrice, setBuyPrice] = useState("950000");
  const [annualRentCompare, setAnnualRentCompare] = useState("60000");
  const [annualOwnerCosts, setAnnualOwnerCosts] = useState("8000");
  const [horizonYears, setHorizonYears] = useState("10");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("aseer-viewing-checklist-v1") || "{}") as Record<string, boolean>;
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("aseer-viewing-checklist-v1", JSON.stringify(checkedItems));
    } catch {
      // The checklist still works for this visit if browser storage is unavailable.
    }
  }, [checkedItems]);

  const price = Math.max(0, Number(propertyPrice) || 0);
  const rent = Math.max(0, Number(annualRent) || 0);
  const expenses = Math.max(0, Number(annualExpenses) || 0);
  const netRent = rent - expenses;
  const grossYield = price > 0 ? (rent / price) * 100 : 0;
  const netYield = price > 0 ? (netRent / price) * 100 : 0;
  const paybackYears = netRent > 0 ? price / netRent : 0;
  const purchasePrice = Math.max(0, Number(buyPrice) || 0);
  const annualRentValue = Math.max(0, Number(annualRentCompare) || 0);
  const annualOwnerCostsValue = Math.max(0, Number(annualOwnerCosts) || 0);
  const comparisonYears = Math.max(1, Number(horizonYears) || 1);
  const ownershipOutlay = purchasePrice + annualOwnerCostsValue * comparisonYears;
  const rentingOutlay = annualRentValue * comparisonYears;
  const completeCount = checklistItems.filter((item) => checkedItems[item.id]).length;

  const selectTool = (tool: ToolKey) => {
    setActiveTool(tool);
    const url = new URL(window.location.href);
    url.searchParams.set("tool", tool);
    window.history.replaceState({}, "", url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-background to-background pb-20 pt-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-sm font-bold text-primary">
              <Wallet className="h-4 w-4" />
              أدوات عملية لاتخاذ قرار أوضح
            </div>
            <h1 className="text-3xl font-black text-foreground md:text-5xl">أدواتك العقارية</h1>
            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
              احسب مؤشرات العقار بنفسك، وجهّز قائمة معاينة تحفظ تقدمك على هذا الجهاز.
            </p>
          </div>
          <Link href="/">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
              العودة للرئيسية <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <div className="mb-7 grid grid-cols-1 gap-3 md:grid-cols-3">
          {tools.map(({ id, title, summary, icon: Icon }) => {
            const selected = activeTool === id;
            return (
              <button
                key={id}
                data-testid={`button-tool-${id}`}
                onClick={() => selectTool(id)}
                aria-pressed={selected}
                className={`rounded-2xl border p-4 text-start transition-all ${
                  selected
                    ? "border-primary bg-primary text-white shadow-lg shadow-primary/15"
                    : "border-border bg-white text-foreground hover:border-primary/35 hover:shadow-md"
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${selected ? "bg-white/15" : "bg-primary/8 text-primary"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  {selected && <CheckCircle2 className="h-5 w-5 text-white/80" />}
                </div>
                <span className="block font-extrabold">{title}</span>
                <span className={`mt-1 block text-sm leading-6 ${selected ? "text-white/75" : "text-muted-foreground"}`}>{summary}</span>
              </button>
            );
          })}
        </div>

        {activeTool === "yield" && (
          <section aria-labelledby="yield-heading" className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
            <GlassCard className="border-white/80 bg-white/90">
              <div className="mb-6 flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-primary">
                  <Percent className="h-5 w-5" />
                </span>
                <div>
                  <h2 id="yield-heading" className="text-xl font-black">قدّر العائد الإيجاري</h2>
                  <p className="mt-1 text-sm text-muted-foreground">أدخل أرقامك السنوية لرؤية العائد قبل التمويل.</p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {numberField(propertyPrice, setPropertyPrice, "قيمة العقار", "input-yield-price", "ر.س")}
                {numberField(annualRent, setAnnualRent, "الإيجار السنوي المتوقع", "input-yield-rent", "ر.س")}
                {numberField(annualExpenses, setAnnualExpenses, "المصاريف السنوية المتوقعة", "input-yield-expenses", "ر.س")}
              </div>
              <div className="mt-6 flex items-start gap-2 rounded-xl bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                تقدير مبسّط لا يشمل تكلفة التمويل أو فترات خلو العقار. استخدمه للمقارنة الأولية فقط.
              </div>
            </GlassCard>

            <GlassCard className="border-primary/10 bg-white">
              <p className="text-sm font-bold text-muted-foreground">العائد الصافي التقديري</p>
              <div className="mt-2 flex items-baseline gap-2">
                <strong data-testid="text-net-yield" className="text-5xl font-black text-primary">{netYield.toLocaleString("ar-SA", { maximumFractionDigits: 2 })}%</strong>
                <span className="text-sm text-muted-foreground">سنوياً</span>
              </div>
              <div className="my-5 h-px bg-border" />
              <dl className="space-y-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">العائد الإجمالي</dt>
                  <dd data-testid="text-gross-yield" className="font-bold text-foreground">{grossYield.toLocaleString("ar-SA", { maximumFractionDigits: 2 })}%</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">الدخل السنوي بعد المصاريف</dt>
                  <dd className="font-bold text-foreground">{formatCurrency(netRent)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">استرداد قيمة العقار تقريباً</dt>
                  <dd className="font-bold text-foreground">{paybackYears ? `${paybackYears.toLocaleString("ar-SA", { maximumFractionDigits: 1 })} سنة` : "—"}</dd>
                </div>
              </dl>
            </GlassCard>
          </section>
        )}

        {activeTool === "compare" && (
          <section aria-labelledby="compare-heading" className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
            <GlassCard className="border-white/80 bg-white/90">
              <div className="mb-6 flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-800">
                  <Home className="h-5 w-5" />
                </span>
                <div>
                  <h2 id="compare-heading" className="text-xl font-black">قارن بين الشراء والاستئجار</h2>
                  <p className="mt-1 text-sm text-muted-foreground">قارن المبالغ المدفوعة خلال المدة التي تختارها.</p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {numberField(buyPrice, setBuyPrice, "سعر العقار", "input-compare-price", "ر.س")}
                {numberField(annualRentCompare, setAnnualRentCompare, "الإيجار السنوي", "input-compare-rent", "ر.س")}
                {numberField(annualOwnerCosts, setAnnualOwnerCosts, "مصاريف المالك السنوية", "input-compare-costs", "ر.س")}
                {numberField(horizonYears, setHorizonYears, "مدة المقارنة", "input-compare-years", "سنة", 1)}
              </div>
              <div className="mt-6 flex items-start gap-2 rounded-xl bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                مقارنة مبسطة للتدفقات النقدية؛ لا تشمل التمويل أو قيمة إعادة البيع أو تغيّر قيمة العقار.
              </div>
            </GlassCard>

            <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-emerald-950 to-primary p-7 text-white shadow-xl shadow-primary/10 md:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Home className="h-6 w-6" />
              </span>
              <p className="mt-8 text-sm font-semibold text-white/65">التدفق النقدي التقديري للشراء</p>
              <strong data-testid="text-buy-outlay" className="mt-2 block text-4xl font-black md:text-5xl">
                {formatCurrency(ownershipOutlay)}
              </strong>
              <span className="mt-1 block text-sm text-white/60">خلال {comparisonYears.toLocaleString("ar-SA")} سنوات</span>
              <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-4">
                <span className="text-sm text-white/65">فرق التدفقات النقدية</span>
                <strong data-testid="text-outlay-difference" className="mt-1 block text-2xl font-black">
                  {formatCurrency(Math.abs(rentingOutlay - ownershipOutlay))}
                </strong>
                <span className="mt-1 block text-xs text-white/60">
                  {rentingOutlay > ownershipOutlay
                    ? "الإيجار أعلى نقدياً وفق هذه المدخلات."
                    : ownershipOutlay > rentingOutlay
                      ? "الشراء أعلى نقدياً وفق هذه المدخلات."
                      : "التدفقات النقدية متساوية وفق هذه المدخلات."}
                </span>
              </div>
              <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-white/65">الإيجار الإجمالي المتوقع</span>
                  <strong data-testid="text-rent-outlay">{formatCurrency(rentingOutlay)}</strong>
                </div>
                <div className="my-3 h-px bg-white/10" />
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-white/65">مدة المقارنة</span>
                  <strong>{comparisonYears.toLocaleString("ar-SA")} سنوات</strong>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTool === "checklist" && (
          <section aria-labelledby="checklist-heading" className="grid gap-5 lg:grid-cols-[1fr_300px]">
            <GlassCard className="border-white/80 bg-white/90">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <ClipboardCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 id="checklist-heading" className="text-xl font-black">قائمة معاينة العقار</h2>
                    <p className="mt-1 text-sm text-muted-foreground">علّم على النقاط التي تحققت منها أثناء الزيارة.</p>
                  </div>
                </div>
                <button
                  data-testid="button-reset-checklist"
                  onClick={() => setCheckedItems({})}
                  className="inline-flex items-center gap-2 self-start rounded-lg px-3 py-2 text-sm font-bold text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <RotateCcw className="h-4 w-4" />
                  إعادة القائمة
                </button>
              </div>
              <div className="space-y-2">
                {checklistItems.map((item) => {
                  const checked = Boolean(checkedItems[item.id]);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                        checked ? "border-primary/20 bg-primary/5" : "border-border/70 bg-white hover:border-primary/30"
                      }`}
                    >
                      <input
                        data-testid={`checkbox-viewing-${item.id}`}
                        type="checkbox"
                        checked={checked}
                        onChange={() => setCheckedItems((current) => ({ ...current, [item.id]: !current[item.id] }))}
                        className="peer sr-only"
                      />
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${checked ? "border-primary bg-primary text-white" : "border-border bg-white text-transparent"}`}>
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className={`text-sm font-semibold ${checked ? "text-primary" : "text-foreground"}`}>{item.label}</span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-5 text-xs leading-5 text-muted-foreground">
                القائمة تذكيرية ولا تغني عن الفحص الهندسي أو مراجعة الوثائق لدى جهة مختصة.
              </p>
            </GlassCard>

            <div className="space-y-4">
              <GlassCard className="bg-primary text-white">
                <p className="text-sm font-semibold text-white/70">تقدم المعاينة</p>
                <strong data-testid="text-checklist-progress" className="mt-2 block text-4xl font-black">
                  {completeCount.toLocaleString("ar-SA")} <span className="text-base font-medium text-white/70">من {checklistItems.length.toLocaleString("ar-SA")}</span>
                </strong>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-300"
                    style={{ width: `${(completeCount / checklistItems.length) * 100}%` }}
                  />
                </div>
                <p className="mt-3 text-sm text-white/75">يُحفظ تقدمك تلقائياً على هذا الجهاز.</p>
              </GlassCard>
              <div className="rounded-2xl border border-border bg-white p-5">
                <h3 className="font-bold text-foreground">بعد الزيارة</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  احتفظ بملاحظاتك وصورك، ثم قارن ما شاهدته مع تفاصيل الإعلان قبل اتخاذ القرار.
                </p>
                <Link href="/properties">
                  <GlowButton variant="outline" className="mt-4 w-full gap-2">
                    العودة للعقارات <ArrowLeft className="h-4 w-4" />
                  </GlowButton>
                </Link>
              </div>
            </div>
          </section>
        )}

        <div className="mt-8 flex items-start gap-2 rounded-xl border border-border/70 bg-white/70 px-4 py-3 text-xs leading-5 text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          النتائج تقديرية للمساعدة على المقارنة الأولية، ولا تمثل تقييماً عقارياً أو استشارة مالية.
        </div>
      </div>
    </div>
  );
}
