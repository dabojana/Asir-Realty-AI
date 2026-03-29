import { useState } from "react";
import { Filter, SlidersHorizontal, Search, MapPin, Loader2, Grid3X3, List, ArrowUpDown, X, BrainCircuit } from "lucide-react";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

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
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  const queryParams = {
    ...(filters.city && { city: filters.city }),
    ...(filters.type && { type: filters.type }),
    ...(filters.minPrice && { minPrice: Number(filters.minPrice) }),
    ...(filters.maxPrice && { maxPrice: Number(filters.maxPrice) }),
    ...(filters.bedrooms && { bedrooms: Number(filters.bedrooms) }),
  };

  const { data, isLoading } = useListProperties(queryParams);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const clearFilters = () => {
    setFilters({ city: "", type: "", status: "", minPrice: "", maxPrice: "", minArea: "", maxArea: "", bedrooms: "", bathrooms: "" });
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== "");

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground mb-1">استكشف العقارات</h1>
            <p className="text-muted-foreground">ابحث بدقة عن عقارك المثالي في منطقة عسير</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg border transition-colors ${viewMode === "grid" ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg border transition-colors ${viewMode === "list" ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-4 flex gap-2">
          <GlowButton 
            variant="outline" 
            className="flex-1"
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          >
            <Filter className="w-4 h-4 me-2" />
            الفلاتر
            {hasActiveFilters && <span className="w-5 h-5 bg-primary text-white rounded-full text-xs flex items-center justify-center ms-1">{Object.values(filters).filter(v => v !== "").length}</span>}
          </GlowButton>
          {hasActiveFilters && (
            <GlowButton variant="ghost" onClick={clearFilters} size="sm">
              <X className="w-4 h-4" />
            </GlowButton>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Sidebar Filters */}
          <div className={`lg:w-72 flex-shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <GlassCard className="sticky top-28 border-border">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
                <div className="flex items-center gap-2 text-lg font-bold font-display text-foreground">
                  <SlidersHorizontal className="w-5 h-5 text-primary" />
                  فلاتر البحث
                </div>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-xs text-destructive hover:underline">مسح الكل</button>
                )}
              </div>

              <div className="space-y-5">
                {/* City */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">المدينة</label>
                  <div className="relative">
                    <MapPin className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <select 
                      name="city"
                      value={filters.city}
                      onChange={handleFilterChange}
                      className="w-full bg-background border border-border rounded-xl py-2.5 ps-9 pe-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 appearance-none"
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

                {/* Type */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">نوع العقار</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["فيلا", "شقة", "أرض", "محل تجاري", "مزرعة"].map(t => (
                      <button
                        key={t}
                        onClick={() => setFilters(p => ({...p, type: p.type === t ? "" : t}))}
                        className={`py-2 px-3 rounded-xl text-sm border transition-all ${filters.type === t ? "bg-primary text-white border-primary font-bold" : "bg-background border-border text-foreground hover:border-primary/30"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">الحالة</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["للبيع", "للإيجار"].map(s => (
                      <button
                        key={s}
                        onClick={() => setFilters(p => ({...p, status: p.status === s ? "" : s}))}
                        className={`py-2 px-3 rounded-xl text-sm border transition-all ${filters.status === s ? "bg-primary text-white border-primary font-bold" : "bg-background border-border text-foreground hover:border-primary/30"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">نطاق السعر (ر.س)</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      name="minPrice"
                      placeholder="من"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      className="w-full bg-background border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                    />
                    <input 
                      type="number" 
                      name="maxPrice"
                      placeholder="إلى"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="w-full bg-background border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                {/* Area */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">المساحة (م²)</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      name="minArea"
                      placeholder="من"
                      value={filters.minArea}
                      onChange={handleFilterChange}
                      className="w-full bg-background border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                    />
                    <input 
                      type="number" 
                      name="maxArea"
                      placeholder="إلى"
                      value={filters.maxArea}
                      onChange={handleFilterChange}
                      className="w-full bg-background border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">عدد الغرف</label>
                  <div className="flex gap-1.5">
                    {["", "1", "2", "3", "4", "5"].map(b => (
                      <button
                        key={b}
                        onClick={() => setFilters(p => ({...p, bedrooms: b}))}
                        className={`flex-1 py-2 rounded-xl text-sm border transition-all ${filters.bedrooms === b ? "bg-primary text-white border-primary font-bold" : "bg-background border-border text-foreground hover:border-primary/30"}`}
                      >
                        {b === "" ? "الكل" : `${b}+`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bathrooms */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">عدد الحمامات</label>
                  <div className="flex gap-1.5">
                    {["", "1", "2", "3", "4"].map(b => (
                      <button
                        key={b}
                        onClick={() => setFilters(p => ({...p, bathrooms: b}))}
                        className={`flex-1 py-2 rounded-xl text-sm border transition-all ${filters.bathrooms === b ? "bg-primary text-white border-primary font-bold" : "bg-background border-border text-foreground hover:border-primary/30"}`}
                      >
                        {b === "" ? "الكل" : `${b}+`}
                      </button>
                    ))}
                  </div>
                </div>

                <GlowButton 
                  className="w-full" 
                  onClick={() => setIsMobileFiltersOpen(false)}
                >
                  <Search className="w-4 h-4 me-1" />
                  عرض النتائج ({data?.total || 0})
                </GlowButton>
              </div>
            </GlassCard>
          </div>

          {/* Results */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-5">
              <div className="text-foreground font-bold">
                {isLoading ? (
                  <span className="text-muted-foreground">جاري البحث...</span>
                ) : (
                  <span>تم العثور على <span className="text-primary">{data?.total || 0}</span> عقار</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                <select className="bg-background border border-border rounded-xl py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer">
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
                  <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">جاري البحث عن العقارات...</p>
                </div>
              </div>
            ) : data?.properties?.length === 0 ? (
              <GlassCard className="text-center py-20 border-dashed">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">لا توجد نتائج</h3>
                <p className="text-muted-foreground mb-6">حاول تغيير خيارات البحث أو توسيع نطاق الفلاتر.</p>
                <GlowButton variant="outline" onClick={clearFilters}>
                  <X className="w-4 h-4 me-2" />
                  مسح جميع الفلاتر
                </GlowButton>
              </GlassCard>
            ) : (
              <div className={viewMode === "grid" 
                ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5" 
                : "flex flex-col gap-4"
              }>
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