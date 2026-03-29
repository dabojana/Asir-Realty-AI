import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Mail, Lock, User, Phone } from "lucide-react";
import { useAuthState } from "@/hooks/use-auth-state";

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

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, isLoggingIn, isRegistering } = useAuthState();

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onLoginSubmit = async (data: LoginForm) => {
    try {
      await login({ data });
    } catch (e) {
      // Error handled in hook
    }
  };

  const onRegisterSubmit = async (data: RegisterForm) => {
    try {
      await register({ data });
    } catch (e) {
      // Error handled in hook
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="w-full max-w-md px-4 relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-primary/20 border border-primary/30 rounded-2xl flex items-center justify-center mb-6 box-glow">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-10 h-10 object-contain" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-2">مرحباً بك في عقارات عسير</h1>
          <p className="text-muted-foreground">سجل دخولك لاكتشاف أفضل الفرص العقارية</p>
        </div>

        <GlassCard className="p-8 border-white/10">
          
          {/* Tabs */}
          <div className="flex bg-secondary/80 p-1 rounded-xl mb-8 border border-white/5">
            <button 
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${isLogin ? 'bg-primary text-white shadow-lg' : 'text-muted-foreground hover:text-white'}`}
              onClick={() => setIsLogin(true)}
            >
              تسجيل الدخول
            </button>
            <button 
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${!isLogin ? 'bg-primary text-white shadow-lg' : 'text-muted-foreground hover:text-white'}`}
              onClick={() => setIsLogin(false)}
            >
              حساب جديد
            </button>
          </div>

          {isLogin ? (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-5">
              <div>
                <div className="relative">
                  <Mail className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    {...loginForm.register("email")}
                    type="email" 
                    placeholder="البريد الإلكتروني" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 ps-12 pe-4 text-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                {loginForm.formState.errors.email && (
                  <p className="text-red-400 text-xs mt-1">{loginForm.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    {...loginForm.register("password")}
                    type="password" 
                    placeholder="كلمة المرور" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 ps-12 pe-4 text-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                {loginForm.formState.errors.password && (
                  <p className="text-red-400 text-xs mt-1">{loginForm.formState.errors.password.message}</p>
                )}
              </div>

              <div className="flex justify-end">
                <a href="#" className="text-sm text-primary hover:underline">نسيت كلمة المرور؟</a>
              </div>

              <GlowButton type="submit" className="w-full" isLoading={isLoggingIn}>
                دخول
              </GlowButton>
            </form>
          ) : (
            <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-5">
              <div>
                <div className="relative">
                  <User className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    {...registerForm.register("name")}
                    type="text" 
                    placeholder="الاسم الكامل" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 ps-12 pe-4 text-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                {registerForm.formState.errors.name && (
                  <p className="text-red-400 text-xs mt-1">{registerForm.formState.errors.name.message}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Mail className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    {...registerForm.register("email")}
                    type="email" 
                    placeholder="البريد الإلكتروني" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 ps-12 pe-4 text-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                {registerForm.formState.errors.email && (
                  <p className="text-red-400 text-xs mt-1">{registerForm.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Phone className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    {...registerForm.register("phone")}
                    type="tel" 
                    placeholder="رقم الجوال (اختياري)" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 ps-12 pe-4 text-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    {...registerForm.register("password")}
                    type="password" 
                    placeholder="كلمة المرور" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 ps-12 pe-4 text-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                {registerForm.formState.errors.password && (
                  <p className="text-red-400 text-xs mt-1">{registerForm.formState.errors.password.message}</p>
                )}
              </div>

              <GlowButton type="submit" className="w-full" isLoading={isRegistering}>
                إنشاء حساب
              </GlowButton>
            </form>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
