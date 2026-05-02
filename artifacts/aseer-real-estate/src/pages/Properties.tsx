import { useState } from "react";
import { Filter, SlidersHorizontal, Search, MapPin, Loader2, Grid3X3, List, ArrowUpDown, X, BrainCircuit, Building2, Bed, Bath, Home as HomeIcon, DollarSign } from "lucide-react";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { motion, AnimatePresence } from "framer-motion";

export default function Properties() {
  const searchParams = new URLSearchParams(window.location.search);

  const [filters, setFilters] = useState({
    city: searchParams.get("city") || "",
    type: searchParams.get("type") || "",
    status: searchParams.get("status") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    minArea: "",
    maxArea: "",
    bedrooms: "",
    bathrooms: "",
  });

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const queryParams = {
    ...(filters.city && { city: filters.city }),
    ...(filters.type && { type: filters.type }),
    ...(filters.minPrice && { minPrice: Number(filters.minPrice) }),
    ...(filters.maxPrice && { maxPrice: Number(filters.maxPrice) }),
    ...(filters.bedrooms && { bedrooms: Number(filters.bedrooms) }),
  };

  const { data, isLoading } = useListProperties(queryParams);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const clearFilters = () => {
    setFilters({ city: "", type: "", status: "", minPrice: "", maxPrice: "", minArea: "", maxArea: "", bedrooms: "", bathrooms: "" });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");
  const activeCount = Object.values(filters).filter((v) => v !== "").length;

  return (
    <div className="pt-[68px] pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-1">استكشف العقارات</h1>
            <p className="text-muted-foreground text-sm">ابحث بدقة عن عقارك المثالي في منطقة عسير</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-muted/60 border border-border rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                title="شبكة"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                title="قائمة"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-4 flex gap-2">
          <GlowButton
            variant="outline"
            className="flex-1 gap-2"
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          >
            <Filter className="w-4 h-4" />
            الفلاتر
            {hasActiveFilters && (
              <span className="w-5 h-5 bg-primary text-white rounded-full text-xs flex items-center justify-center font-bold">
                {activeCount}
              </span>
            )}
          </GlowButton>
          {hasActiveFilters && (
            <GlowButton variant="ghost" onClick={clearFilters} size="sm" className="px-3">
              <X className="w-4 h-4" />
            </GlowButton>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Sidebar Filters ── */}
          <AnimatePresence>
            {(isMobileFiltersOpen || true) && (
              <div className={`lg:w-[268px] flex-shrink-0 ${isMobileFiltersOpen ? "block" : "hidden lg:block"}`}>
                <GlassCard className="sticky top-[80px] border-border/80 p-5">
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <SlidersHorizontal className="w-4 h-4 text-primary" />
                      فلاتر البحث
                      {hasActiveFilters && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">{activeCount}</span>
                      )}
                    </div>
                    {hasActiveFilters && (
                      <button onClick={clearFilters} className="text-xs text-destructive hover:underline font-medium">
                        مسح الكل
                      </button>
                    )}
                  </div>

                  <div className="space-y-5">
                    {/* City */}
                    <FilterSection label="المدينة" icon={MapPin}>
                      <div className="relative">
                        <MapPin className="absolute start-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-primary pointer-events-none" />
                        <select
                          name="city"
                          value={filters.city}
                          onChange={handleFilterChange}
                          className="w-full bg-muted/40 border border-border rounded-xl py-2.5 ps-8 pe-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none"
                        >
                          <option value="">كل المدن</option>
                          {["أبها", "خميس مشيط", "بيشة", "النماص", "محايل عسير", "سراة عبيدة"].map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </FilterSection>

                    {/* Type */}
                    <FilterSection label="نوع العقار" icon={Building2}>
                      <div className="grid grid-cols-2 gap-1.5">
                        {["فيلا", "شقة", "أرض", "محل تجاري", "مزرعة"].map((t) => (
                          <ToggleChip
                            key={t}
                            label={t}
                            active={filters.type === t}
                            onClick={() => setFilters((p) => ({ ...p, type: p.type === t ? "" : t }))}
                          />
                        ))}
                      </div>
                    </FilterSection>

                    {/* Status */}
                    <FilterSection label="الحالة" icon={HomeIcon}>
                      <div className="grid grid-cols-2 gap-1.5">
                        {["للبيع", "للإيجار"].map((s) => (
                          <ToggleChip
                            key={s}
                            label={s}
                            active={filters.status === s}
                            onClick={() => setFilters((p) => ({ ...p, status: p.status === s ? "" : s }))}
                          />
                        ))}
                      </div>
                    </FilterSection>

                    {/* Price */}
                    <FilterSection label="نطاق السعر (ر.س)" icon={DollarSign}>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          name="minPrice"
                          placeholder="من"
                          value={filters.minPrice}
                          onChange={handleFilterChange}
                          className="w-full bg-muted/40 border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                        />
                        <input
                          type="number"
                          name="maxPrice"
                          placeholder="إلى"
                          value={filters.maxPrice}
                          onChange={handleFilterChange}
                          className="w-full bg-muted/40 border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                        />
                      </div>
                    </FilterSection>

                    {/* Area */}
                    <FilterSection label="المساحة (م²)" icon={Building2}>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          name="minArea"
                          placeholder="من"
                          value={filters.minArea}
                          onChange={handleFilterChange}
                          className="w-full bg-muted/40 border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                        />
                        <input
                          type="number"
                          name="maxArea"
                          placeholder="إلى"
                          value={filters.maxArea}
                          onChange={handleFilterChange}
                          className="w-full bg-muted/40 border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                        />
                      </div>
                    </FilterSection>

                    {/* Bedrooms */}
                    <FilterSection label="عدد الغرف" icon={Bed}>
                      <div className="flex gap-1.5">
                        {["", "1", "2", "3", "4", "5"].map((b) => (
                          <button
                            key={b}
                            onClick={() => setFilters((p) => ({ ...p, bedrooms: b }))}
                            className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                              filters.bedrooms === b
                                ? "bg-primary text-white border-primary shadow-sm"
                                : "bg-background border-border text-foreground hover:border-primary/40"
                            }`}
                          >
                            {b === "" ? "الكل" : `${b}+`}
                          </button>
                        ))}
                      </div>
                    </FilterSection>

                    {/* Bathrooms */}
                    <FilterSection label="عدد الحمامات" icon={Bath}>
                      <div className="flex gap-1.5">
                        {["", "1", "2", "3", "4"].map((b) => (
                          <button
                            key={b}
                            onClick={() => setFilters((p) => ({ ...p, bathrooms: b }))}
                            className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                              filters.bathrooms === b
                                ? "bg-primary text-white border-primary shadow-sm"
                                : "bg-background border-border text-foreground hover:border-primary/40"
                            }`}
                          >
                            {b === "" ? "الكل" : `${b}+`}
                          </button>
                        ))}
                      </div>
                    </FilterSection>

                    <GlowButton
                      className="w-full gap-2"
                      onClick={() => setIsMobileFiltersOpen(false)}
                    >
                      <Search className="w-4 h-4" />
                      عرض النتائج {data?.total !== undefined && `(${data.total})`}
                    </GlowButton>
                  </div>
                </GlassCard>
              </div>
            )}
          </AnimatePresence>

          {/* ── Results ── */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-5">
              <div className="text-sm font-semibold">
                {isLoading ? (
                  <span className="text-muted-foreground">جاري البحث...</span>
                ) : (
                  <span className="text-foreground">
                    تم العثور على{" "}
                    <span className="text-primary font-bold">{data?.total ?? 0}</span>{" "}
                    عقار
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
                <select className="bg-background border border-border rounded-xl py-1.5 px-3 text-sm text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer">
                  <option>الأحدث أولاً</option>
                  <option>السعر: من الأقل</option>
                  <option>السعر: من الأعلى</option>
                  <option>المساحة: من الأكبر</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-32">
                <div className="text-center">
                  <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">جاري البحث عن العقارات...</p>
                </div>
              </div>
            ) : data?.properties?.length === 0 ? (
              <GlassCard className="text-center py-20 border-dashed border-2">
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">لا توجد نتائج</h3>
                <p className="text-muted-foreground mb-5 text-sm max-w-sm mx-auto">
                  حاول تغيير خيارات البحث أو توسيع نطاق الفلاتر.
                </p>
                <GlowButton variant="outline" onClick={clearFilters} className="gap-2">
                  <X className="w-4 h-4" />
                  مسح جميع الفلاتر
                </GlowButton>
              </GlassCard>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"
                }
              >
                {data?.properties?.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSection({ label, icon: Icon, children }: { label: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </label>
      {children}
    </div>
  );
}

function ToggleChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`py-2 px-3 rounded-xl text-sm font-medium border transition-all ${
        active
          ? "bg-primary text-white border-primary shadow-sm"
          : "bg-background border-border text-foreground hover:border-primary/40 hover:bg-primary/4"
      }`}
    >
      {label}
    </button>
  );
}
