import { Link, useLocation } from "wouter";
import { Home, Building2, BrainCircuit, User, LogOut, LayoutDashboard } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { useAuthState } from "@/hooks/use-auth-state";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuthState();

  const navLinks = [
    { href: "/", label: "الرئيسية", icon: Home },
    { href: "/properties", label: "العقارات", icon: Building2 },
    { href: "/market", label: "تحليل السوق", icon: BrainCircuit },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass-panel border-t-0 border-x-0 rounded-none px-4 lg:px-8 h-20 flex items-center justify-between">
      <div className="flex items-center gap-12">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center bg-primary/20 rounded-xl border border-primary/30 group-hover:box-glow transition-all">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="عقارات عسير" className="w-7 h-7 object-contain" />
          </div>
          <span className="text-xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-l from-white to-gray-400">
            عقارات <span className="text-primary text-glow">عسير</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href || (link.href !== '/' && location.startsWith(link.href));
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <GlowButton variant="ghost" className="hidden sm:flex gap-2">
                <LayoutDashboard className="w-4 h-4" />
                لوحة التحكم
              </GlowButton>
            </Link>
            <div className="w-10 h-10 rounded-full bg-secondary border border-white/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <button 
              onClick={() => logout()}
              className="text-muted-foreground hover:text-destructive transition-colors p-2 rounded-lg hover:bg-destructive/10"
              title="تسجيل الخروج"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <Link href="/auth">
            <GlowButton variant="primary">تسجيل الدخول</GlowButton>
          </Link>
        )}
      </div>
    </nav>
  );
}
