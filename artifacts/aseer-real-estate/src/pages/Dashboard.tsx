import { useAuthState } from "@/hooks/use-auth-state";
import { Redirect } from "wouter";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { User, Heart, Settings, Building, Star, TrendingUp, Eye, Bell, Edit3 } from "lucide-react";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Tab = "profile" | "favorites" | "listings" | "settings";

export default function Dashboard() {
  const { user, isLoading } = useAuthState();
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const { data, isLoading: loadingProps } = useListProperties({ limit: 4 });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-[68px] flex justify-center items-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return <Redirect to="/auth" />;

  const sidebarNav: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "profile", label: "الملف الشخصي", icon: User },
    { key: "favorites", label: "المفضلة", icon: Heart },
    { key: "listings", label: "عقاراتي", icon: Building },
    { key: "settings", label: "الإعدادات", icon: Settings },
  ];

  const statsCards = [
    { label: "عقارات مشاهدة", value: "٤٨", icon: Eye, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "في المفضلة", value: "١٢", icon: Heart, color: "text-red-500", bg: "bg-red-50" },
    { label: "تنبيهات نشطة", value: "٣", icon: Bell, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "تقارير AI", value: "٧", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="pt-[68px] pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4 max-w-6xl py-8">

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/8 border-2 border-primary/20 flex items-center justify-center text-primary font-black text-xl shadow-sm">
              {user.name?.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                أهلاً بك، {user.name} 👋
              </h1>
              <p className="text-muted-foreground text-sm">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statsCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={stat.label} className="p-4 border-border/70 text-center">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-black font-display text-foreground mb-0.5">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </GlassCard>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <GlassCard className="p-3 border-border/70">
              <div className="space-y-1">
                {sidebarNav.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-sm text-start",
                      activeTab === key
                        ? "bg-primary/10 text-primary font-semibold border border-primary/15"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">

            {activeTab === "profile" && (
              <>
                <GlassCard className="border-border/70">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold font-display text-foreground">المعلومات الشخصية</h2>
                    <GlowButton variant="outline" size="sm" className="gap-1.5">
                      <Edit3 className="w-3.5 h-3.5" />
                      تعديل
                    </GlowButton>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { label: "الاسم الكامل", value: user.name },
                      { label: "البريد الإلكتروني", value: user.email },
                      { label: "رقم الجوال", value: user.phone || "غير محدد" },
                      { label: "نوع الحساب", value: user.role },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <label className="block text-xs font-bold text-muted-foreground mb-1.5 uppercase tracking-wider">{label}</label>
                        <div className="p-3 bg-muted/40 rounded-xl border border-border text-foreground text-sm font-medium">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard className="border-border/70">
                  <div className="flex justify-between items-center mb-5">
                    <h2 className="text-xl font-bold font-display text-foreground">العقارات المفضلة</h2>
                    <span className="text-sm text-muted-foreground">عرض الكل</span>
                  </div>
                  {loadingProps ? (
                    <div className="flex justify-center py-10">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data?.properties?.slice(0, 2).map((prop) => (
                        <PropertyCard key={prop.id} property={prop} />
                      ))}
                    </div>
                  )}
                </GlassCard>
              </>
            )}

            {activeTab === "favorites" && (
              <GlassCard className="border-border/70">
                <h2 className="text-xl font-bold font-display text-foreground mb-5">العقارات المفضلة</h2>
                {loadingProps ? (
                  <div className="flex justify-center py-10">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {data?.properties?.map((prop) => (
                      <PropertyCard key={prop.id} property={prop} />
                    ))}
                  </div>
                )}
              </GlassCard>
            )}

            {activeTab === "listings" && (
              <GlassCard className="border-border/70 text-center py-16">
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">لا توجد عقارات مضافة</h3>
                <p className="text-muted-foreground text-sm mb-5 max-w-sm mx-auto">
                  أضف عقاراتك للنشر على المنصة والوصول لأكثر من ٥٠٠٠ باحث يومياً.
                </p>
                <GlowButton className="gap-2">
                  <Building className="w-4 h-4" />
                  إضافة عقار جديد
                </GlowButton>
              </GlassCard>
            )}

            {activeTab === "settings" && (
              <GlassCard className="border-border/70">
                <h2 className="text-xl font-bold font-display text-foreground mb-6">إعدادات الحساب</h2>
                <div className="space-y-4">
                  {[
                    { label: "تنبيهات البريد الإلكتروني", desc: "استلم إشعارات بالعقارات الجديدة المناسبة لك" },
                    { label: "تنبيهات واتساب", desc: "تنبيهات فورية عبر الواتساب" },
                    { label: "تقارير السوق الأسبوعية", desc: "تقرير أسبوعي بأحدث تحليلات السوق" },
                  ].map(({ label, desc }) => (
                    <div key={label} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/60">
                      <div>
                        <div className="font-medium text-foreground text-sm">{label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
                      </div>
                      <div className="w-11 h-6 bg-primary rounded-full flex items-center justify-end px-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
