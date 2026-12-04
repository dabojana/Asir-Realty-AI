import "./Home.css";
import { useState, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { useGetMarketReport, useListProperties, useToggleFavorite } from "@workspace/api-client-react";
import { useAuthState } from "@/hooks/use-auth-state";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, ArrowUpLeft, BedDouble, Building2, ChevronDown, Compass, Heart,
  Home as HomeIcon, LayoutDashboard, LogOut, MapPin, Menu, Percent, Search,
  ShieldCheck, Square, TrendingUp, X, ChartNoAxesCombined, Wallet,
  ClipboardCheck,
} from "lucide-react";

const cities = ["أبها", "خميس مشيط", "بيشة", "النماص", "محايل عسير", "سراة عبيدة"];
const money = (value: number) =>
  new Intl.NumberFormat("ar-SA", { maximumFractionDigits: 0 }).format(value);

function fallbackImage(type: string) {
  const image = type === "أرض" ? "aseer-land.jpg" : type === "شقة" ? "aseer-apartment.jpg" : "aseer-ridge.jpg";
  return `${import.meta.env.BASE_URL}images/${image}`;
}

export default function Home() {
  const [, setLocation] = useLocation();
  const { data, isLoading, isError, refetch } = useListProperties({ limit: 6 });
  const { data: marketReport } = useGetMarketReport({ city: "أبها" });
  const { user, logout } = useAuthState();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState({ city: "", type: "", status: "", maxPrice: "" });

  const runSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    Object.entries(search).forEach(([key, value]) => value && params.set(key, value));
    setLocation(`/properties?${params.toString()}`);
  };

  const quickSearch = (city: string, type?: string, status?: string) => {
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (type) params.set("type", type);
    if (status) params.set("status", status);
    setLocation(`/properties?${params.toString()}`);
  };

  const favoriteMutation = useToggleFavorite({
    mutation: {
      onSuccess: (result) => {
        void queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
        toast({
          title: result.isFavorited ? "تم حفظ العقار" : "تمت إزالة العقار من المحفوظات",
        });
      },
      onError: () => {
        toast({ title: "تعذر حفظ العقار", description: "سجّل الدخول ثم حاول مرة أخرى.", variant: "destructive" });
      },
    },
  });

  const toggleSaved = (id: number) => favoriteMutation.mutate({ id });
  const marketChange = marketReport?.priceChange;
  const formattedMarketChange = marketChange == null
    ? "—"
    : `${marketChange > 0 ? "+" : ""}${marketChange.toLocaleString("ar-SA", { maximumFractionDigits: 1 })}٪`;

  return (
    <div className="aseer-refined" dir="rtl">
      <header className="refined-header">
        <div className="refined-nav-wrap">
          <Link href="/" className="refined-brand" aria-label="عقارات عسير الرئيسية" data-testid="link-home-brand">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="" />
            <span className="brand-copy">
              <strong>عقارات عسير</strong>
              <small>دليلك إلى بيتٍ في الجبال</small>
            </span>
          </Link>
          <nav className={mobileMenu ? "refined-nav is-open" : "refined-nav"} aria-label="التنقل الرئيسي">
            <Link href="/" className="nav-current" onClick={() => setMobileMenu(false)}>الرئيسية</Link>
            <Link href="/properties" onClick={() => setMobileMenu(false)}>العقارات</Link>
            <Link href="/map" onClick={() => setMobileMenu(false)}>استكشف المنطقة</Link>
            <Link href="/market" onClick={() => setMobileMenu(false)}>مؤشر السوق</Link>
            <Link href="/tools" onClick={() => setMobileMenu(false)}>الأدوات</Link>
            {user && <button className="mobile-nav-logout" onClick={() => { setMobileMenu(false); void logout(); }}><LogOut size={15} /> تسجيل الخروج</button>}
          </nav>
          <div className="nav-actions">
            {user ? (
              <button className="nav-login" onClick={() => logout()} aria-label="تسجيل الخروج" data-testid="button-logout"><LogOut size={15} /></button>
            ) : (
              <Link href="/auth" className="nav-login">دخول</Link>
            )}
            <Link href={user ? "/dashboard" : "/auth?tab=register"} className="nav-add">
              {user ? "لوحتي" : "أضف عقارك"} {user ? <LayoutDashboard size={15} /> : <ArrowUpLeft size={15} />}
            </Link>
          </div>
          <button className="nav-menu-toggle" onClick={() => setMobileMenu((open) => !open)} aria-label={mobileMenu ? "إغلاق القائمة" : "فتح القائمة"} data-testid="button-mobile-menu">
            {mobileMenu ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className="ridge-hero">
          <div className="hero-photo" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-topography" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow"><span /> بيوتٌ تعرف تضاريسها</div>
              <h1>اعثر على مكانك<br /><em>في عسير.</em></h1>
              <p>من ضباب السودة إلى أحياء خميس مشيط — عقارات محلية، وتفاصيل تساعدك تختار على بصيرة.</p>
              <div className="hero-links">
                <Link href="/market" className="hero-market-link"><ChartNoAxesCombined size={17} /> اقرأ حركة السوق <ArrowLeft size={15} /></Link>
                <span className="hero-proof"><ShieldCheck size={16} /> قراءة أقرب لسوق عسير</span>
              </div>
            </div>
            <aside className="hero-note" aria-label="مؤشر السوق في أبها">
              <span className="note-kicker">مؤشر أبها · أحدث تقرير</span>
              <div className="note-number"><span>{formattedMarketChange}</span></div>
              <p>تغير الأسعار المسجل في بيانات السوق</p>
              <div className="note-trend"><TrendingUp size={15} /> التغير السنوي المعلن</div>
              <div className="note-line" />
            </aside>
            <div className="hero-index"><span>١٨°</span> شمالاً&nbsp; · &nbsp;٤٢° شرقاً</div>
          </div>

          <form className="search-dock" onSubmit={runSearch}>
            <div className="search-intro">
              <span className="search-icon"><Search size={21} /></span>
              <span><strong>ابدأ من هنا</strong><small>حدد ما تبحث عنه في عسير</small></span>
            </div>
            <label className="search-field">
              <span>المدينة</span>
              <span className="select-wrap"><MapPin size={15} /><select data-testid="select-search-city" value={search.city} onChange={(e) => setSearch((s) => ({ ...s, city: e.target.value }))}>
                <option value="">كل مدن عسير</option>{cities.map((city) => <option key={city} value={city}>{city}</option>)}
              </select><ChevronDown size={14} /></span>
            </label>
            <label className="search-field">
              <span>نوع العقار</span>
              <span className="select-wrap"><Building2 size={15} /><select data-testid="select-search-type" value={search.type} onChange={(e) => setSearch((s) => ({ ...s, type: e.target.value }))}>
                <option value="">كل الأنواع</option><option>فيلا</option><option>شقة</option><option>أرض</option><option>مزرعة</option>
              </select><ChevronDown size={14} /></span>
            </label>
            <label className="search-field">
              <span>أبحث عن</span>
              <span className="select-wrap"><HomeIcon size={15} /><select data-testid="select-search-status" value={search.status} onChange={(e) => setSearch((s) => ({ ...s, status: e.target.value }))}>
                <option value="">بيع أو إيجار</option><option value="للبيع">للبيع</option><option value="للإيجار">للإيجار</option>
              </select><ChevronDown size={14} /></span>
            </label>
            <label className="search-field search-budget">
              <span>الميزانية القصوى</span>
              <span className="select-wrap"><Wallet size={15} /><select data-testid="select-search-budget" value={search.maxPrice} onChange={(e) => setSearch((s) => ({ ...s, maxPrice: e.target.value }))}>
                <option value="">بلا حد</option><option value="500000">٥٠٠ ألف ر.س</option><option value="1000000">مليون ر.س</option><option value="2000000">مليونان ر.س</option><option value="5000000">٥ ملايين ر.س</option>
              </select><ChevronDown size={14} /></span>
            </label>
            <button className="search-submit" type="submit" data-testid="button-search-properties">ابحث <ArrowLeft size={17} /></button>
          </form>
        </section>

        <section className="local-strip">
          <div className="strip-label"><span className="strip-dot" /> نعرف المنطقة، حيّاً حيّاً</div>
          <div className="city-list">{cities.map((city) => <button key={city} onClick={() => quickSearch(city)} data-testid={`button-city-${city}`}>{city}</button>)}</div>
          <div className="strip-note">استكشف مدن عسير</div>
        </section>

        <section className="discovery-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow"><span /> اختيارات من المنطقة</div>
              <h2>عقارات تستحق <em>أن تراها.</em></h2>
              <p>فرص مختارة بعناية — من بيتٍ بإطلالة إلى أرضٍ لبدايتك القادمة.</p>
            </div>
            <Link href="/properties" className="all-listings" data-testid="link-all-properties">كل العقارات <ArrowLeft size={16} /></Link>
          </div>
          <div className="listing-grid">
            {isLoading ? [1, 2, 3].map((id) => <div className="listing-skeleton" key={id} />) :
              isError ? (
                <div className="listing-empty" role="status">
                  <p>تعذر تحميل العقارات الآن.</p>
                  <button data-testid="button-retry-properties" onClick={() => void refetch()}>أعد المحاولة</button>
                </div>
              ) : data?.properties?.length ? data.properties.map((property) => (
                <article className="listing-card" key={property.id}>
                  <div className="listing-image">
                    <img src={property.images?.[0] || fallbackImage(property.type)} alt={property.images?.[0] ? property.title : "صورة توضيحية لنوع العقار"} loading="lazy" />
                    <div className="image-wash" />
                    <span className="listing-status">{property.status}</span>
                    {!property.images?.[0] && <span className="illustrative-badge">صورة توضيحية</span>}
                    <button
                      data-testid={`button-save-property-${property.id}`}
                      className={property.isFavorited ? "save-property saved" : "save-property"}
                      onClick={() => toggleSaved(property.id)}
                      disabled={favoriteMutation.isPending}
                      aria-label={property.isFavorited ? "إزالة من المحفوظات" : "حفظ العقار"}
                    >
                      <Heart size={18} fill={property.isFavorited ? "currentColor" : "none"} />
                    </button>
                    <span className="listing-price">{money(property.price)} <small>ر.س</small></span>
                  </div>
                  <div className="listing-content">
                    <div className="listing-type">{property.type} <i /> {property.city}</div>
                    <h3>{property.title}</h3>
                    <p className="listing-address"><MapPin size={14} /> {property.district ? `${property.district}، ` : ""}{property.city}</p>
                    <div className="listing-meta">
                      <span><Square size={15} /> {money(property.area)} م²</span>
                      {property.bedrooms && property.bedrooms > 0 && <span><BedDouble size={15} /> {money(property.bedrooms)} غرف</span>}
                      {property.bedrooms === 0 && <span><Compass size={15} /> زاوية مميزة</span>}
                    </div>
                    <div className="listing-actions">
                      <Link href={`/properties/${property.id}`} data-testid={`link-property-details-${property.id}`}>تفاصيل العقار <ArrowLeft size={15} /></Link>
                      <Link href={`/market?propertyId=${property.id}`} aria-label="تحليل هذا العقار" data-testid={`link-property-analysis-${property.id}`}><ChartNoAxesCombined size={17} /></Link>
                    </div>
                  </div>
                </article>
              )) : (
                <div className="listing-empty">
                  <p>لا توجد عقارات منشورة حالياً في هذه القائمة.</p>
                  <Link href="/properties">استكشف العقارات <ArrowLeft size={15} /></Link>
                </div>
              )}
          </div>
          <div className="browse-mobile"><Link href="/properties">تصفح جميع العقارات <ArrowLeft size={16} /></Link></div>
        </section>

        <section className="tools-section">
          <div className="tools-heading">
            <div>
              <div className="eyebrow section-eyebrow"><span /> أدوات قبل القرار</div>
              <h2>احسبها، قبل <em>أن تحسمها.</em></h2>
            </div>
            <p>ثلاث أدوات عملية تختصر عليك الأسئلة المهمة، وتبقي قرارك بيدك.</p>
          </div>
          <div className="tool-grid">
            <button className="tool-card tool-yield" data-testid="button-open-tool-yield" onClick={() => setLocation("/tools?tool=yield")}>
              <span className="tool-icon"><Percent size={22} /></span>
              <span className="tool-number">٠١ / استثمار</span>
              <strong>قدّر عائدك الإيجاري</strong>
              <span className="tool-description">أدخل قيمة العقار والإيجار المتوقع، واعرف العائد السنوي التقريبي.</span>
              <span className="tool-cta">احسب العائد <ArrowLeft size={15} /></span>
              <span className="tool-watermark">٪</span>
            </button>
            <button className="tool-card tool-compare" data-testid="button-open-tool-compare" onClick={() => setLocation("/tools?tool=compare")}>
              <span className="tool-icon"><HomeIcon size={22} /></span>
              <span className="tool-number">٠٢ / سكن</span>
              <strong>شراء أم استئجار؟</strong>
              <span className="tool-description">قارن تكلفة الشراء والإيجار خلال المدة التي تختارها.</span>
              <span className="tool-cta">قارن الخيارين <ArrowLeft size={15} /></span>
              <span className="tool-watermark">؟</span>
            </button>
            <button className="tool-card tool-checklist" data-testid="button-open-tool-checklist" onClick={() => setLocation("/tools?tool=checklist")}>
              <span className="tool-icon"><ClipboardCheck size={22} /></span>
              <span className="tool-number">٠٣ / زيارة</span>
              <strong>قائمة معاينة العقار</strong>
              <span className="tool-description">قائمة تحفظها وتعود إليها في كل زيارة — من الصك حتى تفاصيل الحي.</span>
              <span className="tool-cta">جهّز قائمتك <ArrowLeft size={15} /></span>
              <span className="tool-watermark">✓</span>
            </button>
          </div>
        </section>

        <section className="market-feature">
          <div className="market-art" aria-hidden="true">
            <div className="contour contour-one" /><div className="contour contour-two" /><div className="contour contour-three" />
            <div className="market-stat">
              <span>متوسط سعر العقار في أبها</span>
              <strong>{marketReport ? money(marketReport.averagePrice) : "—"} <small>ر.س</small></strong>
              <i><TrendingUp size={13} /> {formattedMarketChange} خلال عام</i>
            </div>
            <div className="market-pin"><MapPin size={18} /><span>أبها</span></div>
          </div>
          <div className="market-copy">
            <div className="eyebrow market-eyebrow"><span /> خريطة السوق المحلي</div>
            <h2>القرار الجيد يبدأ<br />من <em>صورة أوضح.</em></h2>
            <p>اطّلع على اتجاهات الأسعار والأحياء الأكثر حركة في مدن عسير. بيانات واضحة تساعدك تميّز السعر المناسب والفرصة الحقيقية.</p>
            <Link href="/market" className="market-button">استكشف تحليل السوق <ArrowLeft size={16} /></Link>
            <span className="market-footnote"><ShieldCheck size={14} /> المؤشر يتحدث بحسب البيانات المتاحة</span>
          </div>
        </section>

        <section className="trust-section">
          <div className="trust-copy">
            <span className="trust-seal"><ShieldCheck size={25} /></span>
            <div><strong>قرارك أوضح من البداية.</strong><p>تفاصيل العقار، أدوات عملية، ونظرة أقرب إلى سوق عسير.</p></div>
          </div>
          <div className="trust-points">
            <div><span>٠١</span><strong>تفاصيل واضحة</strong><small>المعلومات كما وردت في الإعلان</small></div>
            <div><span>٠٢</span><strong>سوق محلي</strong><small>نعرف أحياء ومدن المنطقة</small></div>
            <div><span>٠٣</span><strong>أدوات عملية</strong><small>أرقام تساعدك تقرر</small></div>
          </div>
        </section>
      </main>

      <footer className="refined-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="refined-brand"><img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="" /><span className="brand-copy"><strong>عقارات عسير</strong><small>دليلك إلى بيتٍ في الجبال</small></span></Link>
            <p>مساحتك لاكتشاف العقار المناسب في منطقة عسير — بمعلومات محلية، ونظرة أوضح للسوق.</p>
          </div>
          <div><h4>تصفح</h4><Link href="/properties">كل العقارات</Link><Link href="/map">استكشف المدن</Link><Link href="/market">تحليل السوق</Link><Link href="/tools">الأدوات العقارية</Link></div>
          <div><h4>المنطقة</h4><Link href="/map">استكشف خريطة عسير</Link><span>أبها، منطقة عسير</span></div>
          <div className="footer-cta"><span>تبحث عن مشترٍ؟</span><strong>عقارك يستحق<br />المكان المناسب.</strong><Link href="/auth?tab=register">أضف عقارك <ArrowLeft size={15} /></Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} عقارات عسير · جميع الحقوق محفوظة</span><span>من عسير، لأهلها ولكل من يحبها.</span></div>
      </footer>

    </div>
  );
}
