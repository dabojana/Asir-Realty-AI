import { Link, useLocation } from "wouter";
import { Home, Building2, BrainCircuit, Calculator, LogOut, LayoutDashboard, PhoneCall, PlusCircle, Menu, X, Map } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { useAuthState } from "@/hooks/use-auth-state";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuthState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "الرئيسية", icon: Home },
    { href: "/properties", label: "العقارات", icon: Building2 },
    { href: "/map", label: "الخريطة الحرارية", icon: Map },
    { href: "/market", label: "تحليل AI", icon: BrainCircuit },
    { href: "/tools", label: "الأدوات", icon: Calculator },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 px-4 lg:px-8 h-[68px] flex items-center justify-between",
          scrolled
            ? "bg-white/98 backdrop-blur-xl shadow-[0_2px_24px_rgba(0,0,0,0.09)] border-b border-border"
            : "bg-white/95 backdrop-blur-xl border-b border-border/60"
        )}
      >
        <div className="flex items-center gap-5">
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative w-9 h-9 flex items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5 rounded-xl border border-primary/20 group-hover:border-primary/40 transition-all shadow-sm">
              <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="عقارات عسير" className="w-6 h-6 object-contain" />
            </div>
            <div className="hidden sm:block">
              <span className="text-[17px] font-display font-black text-foreground leading-tight">
                عقارات <span className="text-primary">عسير</span>
              </span>
              <div className="text-[10px] text-muted-foreground leading-none font-medium tracking-wide">منصة العقارات الذكية</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg font-medium transition-all text-sm",
                    isActive
                      ? "text-primary font-semibold bg-primary/6"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0.5 inset-x-3 h-0.5 bg-primary rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="tel:+966500000000"
            className="hidden lg:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            <PhoneCall className="w-4 h-4" />
            <span>اتصل بنا</span>
          </a>

          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard">
                <GlowButton variant="outline" size="sm" className="hidden sm:flex gap-1.5 h-9">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  لوحتي
                </GlowButton>
              </Link>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/25 to-primary/10 border-2 border-primary/25 flex items-center justify-center text-primary font-bold text-sm select-none cursor-default">
                {user.name?.charAt(0)}
              </div>
              <button
                onClick={() => logout()}
                className="text-muted-foreground hover:text-destructive transition-colors p-2 rounded-lg hover:bg-destructive/8"
                title="تسجيل الخروج"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/auth">
                <GlowButton variant="ghost" size="sm" className="h-9 hidden sm:flex">دخول</GlowButton>
              </Link>
              <Link href="/auth?tab=register">
                <GlowButton size="sm" className="h-9 gap-1.5 shadow-sm shadow-primary/20">
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">أضف عقارك</span>
                  <span className="sm:hidden">تسجيل</span>
                </GlowButton>
              </Link>
            </div>
          )}

          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="قائمة"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[68px] z-40 bg-white/99 backdrop-blur-xl border-b border-border shadow-xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-[15px]",
                      isActive
                        ? "bg-primary/10 text-primary font-semibold border border-primary/15"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
            {!user && (
              <div className="flex gap-2 pt-3 border-t border-border">
                <Link href="/auth" onClick={() => setMobileOpen(false)} className="flex-1">
                  <GlowButton variant="outline" className="w-full">دخول</GlowButton>
                </Link>
                <Link href="/auth?tab=register" onClick={() => setMobileOpen(false)} className="flex-1">
                  <GlowButton className="w-full">حساب جديد</GlowButton>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
