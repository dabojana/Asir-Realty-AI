import { useState } from "react";
import { useLocation } from "wouter";
import { Filter, SlidersHorizontal, Search, MapPin, Loader2 } from "lucide-react";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

export default function Properties() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const [filters, setFilters] = useState({
    city: searchParams.get("city") || "",
    type: searchParams.get("type") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    bedrooms: searchParams.get("bedrooms") || "",
  });

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Build params for API safely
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

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">استكشف العقارات</h1>
          <p className="text-muted-foreground">ابحث عن عقارك المثالي في منطقة عسير</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <GlowButton 
            variant="outline" 
            className="lg:hidden w-full mb-4"
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          >
            <Filter className="w-5 h-5 me-2" />
            تصفية النتائج
          </GlowButton>

          {/* Sidebar Filters */}
          <div className={`lg:w-80 flex-shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <GlassCard className="sticky top-28 border-white/10">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10 text-xl font-bold font-display">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                فلاتر البحث
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">المدينة</label>
                  <div className="relative">
                    <MapPin className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <select 
                      name="city"
                      value={filters.city}
                      onChange={handleFilterChange}
                      className="w-full bg-secondary/50 border border-white/10 rounded-xl py-3 ps-10 pe-4 text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
                    >
                      <option value="">الكل</option>
                      <option value="أبها">أبها</option>
                      <option value="خميس مشيط">خميس مشيط</option>
                      <option value="بيشة">بيشة</option>
                      <option value="النماص">النماص</option>
                      <option value="محايل عسير">محايل عسير</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">نوع العقار</label>
                  <select 
                    name="type"
                    value={filters.type}
                    onChange={handleFilterChange}
                    className="w-full bg-secondary/50 border border-white/10 rounded-xl py-3 px-4 text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
                  >
                    <option value="">الكل</option>
                    <option value="villa">فيلا</option>
                    <option value="apartment">شقة</option>
                    <option value="land">أرض</option>
                    <option value="commercial">تجاري</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">السعر (ر.س)</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      name="minPrice"
                      placeholder="من"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      className="w-full bg-secondary/50 border border-white/10 rounded-xl py-2 px-3 text-foreground focus:outline-none focus:border-primary placeholder:text-gray-600"
                    />
                    <input 
                      type="number" 
                      name="maxPrice"
                      placeholder="إلى"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="w-full bg-secondary/50 border border-white/10 rounded-xl py-2 px-3 text-foreground focus:outline-none focus:border-primary placeholder:text-gray-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">عدد الغرف</label>
                  <select 
                    name="bedrooms"
                    value={filters.bedrooms}
                    onChange={handleFilterChange}
                    className="w-full bg-secondary/50 border border-white/10 rounded-xl py-3 px-4 text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
                  >
                    <option value="">الكل</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>

                <GlowButton 
                  className="w-full mt-4" 
                  onClick={() => setIsMobileFiltersOpen(false)}
                >
                  <Search className="w-4 h-4 me-2" />
                  تطبيق الفلاتر
                </GlowButton>
              </div>
            </GlassCard>
          </div>

          {/* Properties Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                {isLoading ? "جاري البحث..." : `تم العثور على ${data?.total || 0} عقار`}
              </h2>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            ) : data?.properties?.length === 0 ? (
              <GlassCard className="text-center py-20 border-dashed">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">لا توجد نتائج</h3>
                <p className="text-muted-foreground">حاول تغيير خيارات البحث للعثور على عقارات أكثر.</p>
                <GlowButton 
                  variant="outline" 
                  className="mt-6 mx-auto"
                  onClick={() => setFilters({city: "", type: "", minPrice: "", maxPrice: "", bedrooms: ""})}
                >
                  مسح الفلاتر
                </GlowButton>
              </GlassCard>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
