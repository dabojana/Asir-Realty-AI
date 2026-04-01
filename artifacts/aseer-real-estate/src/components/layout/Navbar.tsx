import { Link, useLocation } from "wouter";
import { Home, Building2, BrainCircuit, User, LogOut, LayoutDashboard, PhoneCall, PlusCircle, Menu, X, Map } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { useAuthState } from "@/hooks/use-auth-state";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuthState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "الرئيسية", icon: Home },
    { href: "/properties", label: "العقارات", icon: Building2 },
    { href: "/map", label: "الخريطة الحرارية", icon: Map },
    { href: "/market", label: "تحليل AI", icon: BrainCircuit },
  ];

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-border shadow-sm px-4 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-all">
              <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="عقارات عسير" className="w-7 h-7 object-contain" />
            </div>
            <div>
              <span className="text-lg font-display font-black text-foreground">
                عقارات <span className="text-primary">عسير</span>
              </span>
              <div className="text-xs text-muted-foreground -mt-0.5">منصة العقارات الذكية</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href || (link.href !== '/' && location.startsWith(link.href));
              return (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all text-sm",
                    isActive 
                      ? "bg-primary/10 text-primary font-bold" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a href="tel:+966500000000" className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <PhoneCall className="w-4 h-4" />
            <span>اتصل بنا</span>
          </a>
          
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard">
                <GlowButton variant="outline" size="sm" className="hidden sm:flex gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  لوحتي
                </GlowButton>
              </Link>
              <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                {user.name?.charAt(0)}
              </div>
              <button 
                onClick={() => logout()}
                className="text-muted-foreground hover:text-destructive transition-colors p-2 rounded-lg hover:bg-destructive/10"
                title="تسجيل الخروج"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/auth">
                <GlowButton variant="ghost" size="sm">دخول</GlowButton>
              </Link>
              <Link href="/auth?tab=register">
                <GlowButton variant="primary" size="sm">
                  <PlusCircle className="w-4 h-4" />
                  أضف عقارك
                </GlowButton>
              </Link>
            </div>
          )}
          
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 z-40 bg-white/98 backdrop-blur-xl border-b border-border shadow-lg p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href || (link.href !== '/' && location.startsWith(link.href));
              return (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all",
                    isActive 
                      ? "bg-primary/10 text-primary font-bold" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </>
  );
}