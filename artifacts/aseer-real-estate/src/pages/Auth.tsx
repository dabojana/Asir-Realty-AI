import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Mail, Lock, User, Phone, Eye, EyeOff, BrainCircuit, CheckCircle, MapPin } from "lucide-react";
import { useAuthState } from "@/hooks/use-auth-state";
import { useState as useToggle } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("بريد إلكتروني غير صالح"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

const registerSchema = loginSchema.extend({
  name: z.string().min(2, "الاسم مطلوب"),
  phone: z.string().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

function InputField({
  icon: Icon,
  type = "text",
  placeholder,
  error,
  ...props
}: {
  icon: React.ElementType;
  type?: string;
  placeholder: string;
  error?: string;
  [key: string]: any;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div>
      <div className="relative">
        <Icon className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          type={inputType}
          placeholder={placeholder}
          className="w-full bg-muted/40 border border-border rounded-xl py-3 ps-11 pe-4 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-muted-foreground text-sm"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-destructive text-xs mt-1.5 flex items-center gap-1">{error}</p>}
    </div>
  );
}

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, isLoggingIn, isRegistering } = useAuthState();

  const loginForm = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onLoginSubmit = async (data: LoginForm) => {
    try { await login({ data }); } catch { }
  };
  const onRegisterSubmit = async (data: RegisterForm) => {
    try { await register({ data }); } catch { }
  };

  const benefits = [
    "تصفح أكثر من ١٢٠٠ عقار في منطقة عسير",
    "احفظ عقاراتك المفضلة للرجوع إليها",
    "احصل على تحليل AI فوري لأي عقار",
    "تلقّ تنبيهات عند توفر عقارات جديدة",
  ];

  return (
    <div className="min-h-screen pt-[68px] flex">
      {/* ─── Left panel (branding) ─────────────────── */}
      <div className="hidden lg:flex flex-col flex-1 bg-gradient-to-br from-primary via-emerald-700 to-emerald-900 p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="absolute -top-32 -end-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -start-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center border border-white/30">
              <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-7 h-7 object-contain" />
            </div>
            <div>
              <span className="text-xl font-display font-black text-white">عقارات عسير</span>
              <div className="text-xs text-white/70 font-medium">منصة العقارات الذكية</div>
            </div>
          </div>

          <div className="my-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-white/90 text-sm font-medium mb-6 border border-white/20">
              <BrainCircuit className="w-4 h-4" />
              مدعوم بتقنية الذكاء الاصطناعي
            </div>
            <h2 className="text-4xl font-display font-bold text-white mb-5 leading-tight">
              ابدأ رحلتك العقارية في منطقة عسير
            </h2>
            <p className="text-white/75 text-lg mb-10 leading-relaxed">
              انضم لآلاف المستخدمين الذين يثقون بمنصتنا للعثور على أفضل العقارات واتخاذ قرارات استثمارية ذكية.
            </p>
            <div className="space-y-4">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 text-white/90 text-[15px]">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 border border-white/30">
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                  </div>
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-auto">
            <MapPin className="w-4 h-4 text-white/60" />
            <span className="text-white/60 text-sm">أبها · خميس مشيط · بيشة · النماص وأكثر</span>
          </div>
        </div>
      </div>

      {/* ─── Right panel (form) ────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mb-5 shadow-sm lg:hidden">
              <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-9 h-9 object-contain" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground mb-1">
              {isLogin ? "مرحباً بعودتك" : "أنشئ حسابك"}
            </h1>
            <p className="text-muted-foreground text-sm">
              {isLogin ? "سجل دخولك لاكتشاف أفضل الفرص العقارية" : "انضم إلى منصة عقارات عسير الذكية"}
            </p>
          </div>

          <GlassCard className="p-7 shadow-lg">
            {/* Tab toggle */}
            <div className="flex bg-muted/60 p-1 rounded-xl mb-7 border border-border">
              {[{ key: true, label: "تسجيل الدخول" }, { key: false, label: "حساب جديد" }].map(({ key, label }) => (
                <button
                  key={String(key)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    isLogin === key
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setIsLogin(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {isLogin ? (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={loginForm.handleSubmit(onLoginSubmit)}
                  className="space-y-4"
                >
                  <InputField
                    icon={Mail}
                    type="email"
                    placeholder="البريد الإلكتروني"
                    error={loginForm.formState.errors.email?.message}
                    {...loginForm.register("email")}
                  />
                  <InputField
                    icon={Lock}
                    type="password"
                    placeholder="كلمة المرور"
                    error={loginForm.formState.errors.password?.message}
                    {...loginForm.register("password")}
                  />
                  <div className="flex justify-end">
                    <a href="#" className="text-xs text-primary hover:underline font-medium">نسيت كلمة المرور؟</a>
                  </div>
                  <GlowButton type="submit" className="w-full h-11 text-base" isLoading={isLoggingIn}>
                    تسجيل الدخول
                  </GlowButton>
                </motion.form>
              ) : (
                <motion.form
                  key="register"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={registerForm.handleSubmit(onRegisterSubmit)}
                  className="space-y-4"
                >
                  <InputField
                    icon={User}
                    placeholder="الاسم الكامل"
                    error={registerForm.formState.errors.name?.message}
                    {...registerForm.register("name")}
                  />
                  <InputField
                    icon={Mail}
                    type="email"
                    placeholder="البريد الإلكتروني"
                    error={registerForm.formState.errors.email?.message}
                    {...registerForm.register("email")}
                  />
                  <InputField
                    icon={Phone}
                    type="tel"
                    placeholder="رقم الجوال (اختياري)"
                    {...registerForm.register("phone")}
                  />
                  <InputField
                    icon={Lock}
                    type="password"
                    placeholder="كلمة المرور"
                    error={registerForm.formState.errors.password?.message}
                    {...registerForm.register("password")}
                  />
                  <GlowButton type="submit" className="w-full h-11 text-base" isLoading={isRegistering}>
                    إنشاء حساب
                  </GlowButton>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassCard>

          <p className="text-center text-xs text-muted-foreground mt-5">
            بتسجيل الدخول، أنت توافق على{" "}
            <a href="#" className="text-primary hover:underline">الشروط والأحكام</a>
            {" "}و{" "}
            <a href="#" className="text-primary hover:underline">سياسة الخصوصية</a>
          </p>
        </div>
      </div>
    </div>
  );
}
