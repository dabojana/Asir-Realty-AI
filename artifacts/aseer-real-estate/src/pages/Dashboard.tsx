import { useAuthState } from "@/hooks/use-auth-state";
import { Redirect } from "wouter";
import { GlassCard } from "@/components/ui/GlassCard";
import { User, Heart, Settings, Building } from "lucide-react";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyCard } from "@/components/PropertyCard";

export default function Dashboard() {
  const { user, isLoading } = useAuthState();
  
  // Note: For a real app, the backend should support a query like `?favoritedBy=me`
  // We'll just fetch a generic list for demonstration of the dashboard layout.
  const { data, isLoading: loadingProps } = useListProperties({ limit: 4 });

  if (isLoading) {
    return <div className="min-h-screen pt-24 flex justify-center"><div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }

  if (!user) {
    return <Redirect to="/auth" />;
  }

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold mb-2">لوحة التحكم</h1>
          <p className="text-muted-foreground">أهلاً بك يا {user.name}، إليك ملخص نشاطك</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <GlassCard className="border-white/5 space-y-2 p-4">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/20 text-primary font-bold border border-primary/30">
                <User className="w-5 h-5" />
                الملف الشخصي
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                <Heart className="w-5 h-5" />
                المفضلة
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                <Building className="w-5 h-5" />
                عقاراتي
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
                الإعدادات
              </button>
            </GlassCard>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Profile Info */}
            <GlassCard className="border-white/5">
              <h2 className="text-xl font-bold font-display mb-6">المعلومات الشخصية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">الاسم الكامل</label>
                  <div className="p-3 bg-secondary/50 rounded-lg border border-white/5 text-white">{user.name}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">البريد الإلكتروني</label>
                  <div className="p-3 bg-secondary/50 rounded-lg border border-white/5 text-white">{user.email}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">رقم الجوال</label>
                  <div className="p-3 bg-secondary/50 rounded-lg border border-white/5 text-white">{user.phone || 'غير محدد'}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">نوع الحساب</label>
                  <div className="p-3 bg-secondary/50 rounded-lg border border-white/5 text-white">{user.role}</div>
                </div>
              </div>
            </GlassCard>

            {/* Saved Properties */}
            <GlassCard className="border-white/5">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold font-display">العقارات المفضلة مؤخراً</h2>
              </div>
              
              {loadingProps ? (
                <div className="flex justify-center py-10"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data?.properties?.slice(0, 2).map((prop) => (
                    <PropertyCard key={prop.id} property={prop} />
                  ))}
                </div>
              )}
            </GlassCard>

          </div>
        </div>

      </div>
    </div>
  );
}
