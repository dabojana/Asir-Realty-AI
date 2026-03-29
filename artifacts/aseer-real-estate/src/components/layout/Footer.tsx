import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative w-10 h-10 flex items-center justify-center bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-all">
                <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="عقارات عسير" className="w-7 h-7 object-contain" />
              </div>
              <div>
                <span className="text-xl font-display font-black text-foreground">
                  عقارات <span className="text-primary">عسير</span>
                </span>
                <div className="text-xs text-muted-foreground -mt-0.5">منصة العقارات الذكية</div>
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              المنصة العقارية الأولى المدعومة بالذكاء الاصطناعي في منطقة عسير. نقدم لك أحدث التقنيات للعثور على عقار أحلامك وتقييم فرص الاستثمار بذكاء ودقة.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold font-display mb-6 text-foreground">روابط سريعة</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">الرئيسية</Link></li>
              <li><Link href="/properties" className="text-muted-foreground hover:text-primary transition-colors">جميع العقارات</Link></li>
              <li><Link href="/market" className="text-muted-foreground hover:text-primary transition-colors">تحليل السوق AI</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">من نحن</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-display mb-6 text-foreground">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>المملكة العربية السعودية، منطقة عسير، أبها، طريق الملك فهد</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@aseer-realestate.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} عقارات عسير. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}