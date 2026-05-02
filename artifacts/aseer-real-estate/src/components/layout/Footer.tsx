import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/8 rounded-xl border border-primary/20 group-hover:border-primary/40 transition-all shadow-sm">
                <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="عقارات عسير" className="w-7 h-7 object-contain" />
              </div>
              <div>
                <span className="text-xl font-display font-black text-foreground">
                  عقارات <span className="text-primary">عسير</span>
                </span>
                <div className="text-xs text-muted-foreground -mt-0.5 font-medium">منصة العقارات الذكية</div>
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed text-[15px]">
              المنصة العقارية الأولى المدعومة بالذكاء الاصطناعي في منطقة عسير. نقدم لك أحدث التقنيات للعثور على عقار أحلامك وتقييم فرص الاستثمار بذكاء ودقة.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold font-display mb-5 text-foreground flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              روابط سريعة
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "الرئيسية" },
                { href: "/properties", label: "جميع العقارات" },
                { href: "/market", label: "تحليل السوق AI" },
                { href: "/map", label: "الخريطة الحرارية" },
                { href: "#", label: "من نحن" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1.5 group">
                    <span className="w-1 h-1 bg-primary/40 rounded-full group-hover:bg-primary transition-colors flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold font-display mb-5 text-foreground flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              تواصل معنا
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>المملكة العربية السعودية، منطقة عسير، أبها، طريق الملك فهد</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>info@aseer-realestate.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} عقارات عسير. جميع الحقوق محفوظة.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
