import "./_group.css";
import "./Refined.css";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "./_router";
import { useListProperties } from "./_mockApi";
import {
  ArrowLeft, ArrowUpLeft, BedDouble, Building2, Check, CheckCircle2, ChevronDown,
  Compass, Heart, Home, MapPin, Menu, Search, ShieldCheck, Sparkles, Square,
  TrendingUp, X, ChartNoAxesCombined, Wallet, ClipboardCheck, Clock3,
} from "lucide-react";

type ToolKey = "yield" | "compare" | "checklist";

const cities = ["أبها", "خميس مشيط", "بيشة", "النماص", "محايل عسير", "سراة عبيدة"];
const photoById: Record<number, string> = {
  1: "/__mockup/images/aseer-ridge.jpg",
  2: "/__mockup/images/aseer-apartment.jpg",
  3: "/__mockup/images/aseer-land.jpg",
};
const checklistItems = [
  "التأكد من صك الملكية",
  "فحص التمديدات والتشطيبات",
  "زيارة العقار في أوقات مختلفة",
  "مراجعة الخدمات والطرق القريبة",
  "تقدير تكاليف الصيانة",
];

const money = (value: number) =>
  new Intl.NumberFormat("ar-SA", { maximumFractionDigits: 0 }).format(value);

export function Refined() {
  const [, setLocation] = useLocation();
  const { data, isLoading } = useListProperties({ limit: 6 });
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [tool, setTool] = useState<ToolKey | null>(null);
  const [search, setSearch] = useState({ city: "", type: "", status: "", maxPrice: "" });
  const [purchasePrice, setPurchasePrice] = useState("1850000");
  const [monthlyRent, setMonthlyRent] = useState("7800");
  const [rentCompare, setRentCompare] = useState("4200");
  const [buyPrice, setBuyPrice] = useState("950000");
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const savedChecklist = window.localStorage.getItem("aseer-viewing-checklist");
      const parsed = savedChecklist ? JSON.parse(savedChecklist) : [];
      return Array.isArray(parsed) ? parsed.filter((item): item is string => checklistItems.includes(item)) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("aseer-viewing-checklist", JSON.stringify(checked));
    } catch {
      // Checklist remains usable when browser storage is unavailable.
    }
  }, [checked]);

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

  const toggleSaved = (id: number) =>
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  const yieldRate = Number(purchasePrice) > 0
    ? (Number(monthlyRent) * 12 / Number(purchasePrice) * 100)
    : 0;
  const ownershipCost = Number(buyPrice) + Number(buyPrice) * 0.06;
  const rentingCost = Number(rentCompare) * 12 * 10;
  const checkedCount = checked.length;

  return (
    <div className="aseer-refined" dir="rtl">
      <header className="refined-header">
        <div className="refined-nav-wrap">
          <Link href="/" className="refined-brand" aria-label="عقارات عسير الرئيسية">
            <img src="/__mockup/images/logo.png" alt="" />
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
          </nav>
          <div className="nav-actions">
            <Link href="/auth" className="nav-login">دخول</Link>
            <Link href="/auth?tab=register" className="nav-add">أضف عقارك <ArrowUpLeft size={15} /></Link>
          </div>
          <button className="nav-menu-toggle" onClick={() => setMobileMenu((open) => !open)} aria-label={mobileMenu ? "إغلاق القائمة" : "فتح القائمة"}>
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
                <span className="hero-proof"><ShieldCheck size={16} /> بيانات محلية موثوقة</span>
              </div>
            </div>
            <aside className="hero-note" aria-label="مؤشر السوق في أبها">
              <span className="note-kicker">نبض عسير · الربع الحالي</span>
              <div className="note-number">+<span>٤٫٨</span><small>٪</small></div>
              <p>نمو متوسط أسعار البيع في أبها</p>
              <div className="note-trend"><TrendingUp size={15} /> مقارنةً بالربع السابق</div>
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
              <span className="select-wrap"><MapPin size={15} /><select value={search.city} onChange={(e) => setSearch((s) => ({ ...s, city: e.target.value }))}>
                <option value="">كل مدن عسير</option>{cities.map((city) => <option key={city} value={city}>{city}</option>)}
              </select><ChevronDown size={14} /></span>
            </label>
            <label className="search-field">
              <span>نوع العقار</span>
              <span className="select-wrap"><Building2 size={15} /><select value={search.type} onChange={(e) => setSearch((s) => ({ ...s, type: e.target.value }))}>
                <option value="">كل الأنواع</option><option>فيلا</option><option>شقة</option><option>أرض</option><option>مزرعة</option>
              </select><ChevronDown size={14} /></span>
            </label>
            <label className="search-field">
              <span>أبحث عن</span>
              <span className="select-wrap"><Home size={15} /><select value={search.status} onChange={(e) => setSearch((s) => ({ ...s, status: e.target.value }))}>
                <option value="">بيع أو إيجار</option><option value="للبيع">للبيع</option><option value="للإيجار">للإيجار</option>
              </select><ChevronDown size={14} /></span>
            </label>
            <label className="search-field search-budget">
              <span>الميزانية القصوى</span>
              <span className="select-wrap"><Wallet size={15} /><select value={search.maxPrice} onChange={(e) => setSearch((s) => ({ ...s, maxPrice: e.target.value }))}>
                <option value="">بلا حد</option><option value="500000">٥٠٠ ألف ر.س</option><option value="1000000">مليون ر.س</option><option value="2000000">مليونان ر.س</option><option value="5000000">٥ ملايين ر.س</option>
              </select><ChevronDown size={14} /></span>
            </label>
            <button className="search-submit" type="submit">ابحث <ArrowLeft size={17} /></button>
          </form>
        </section>

        <section className="local-strip">
          <div className="strip-label"><span className="strip-dot" /> نعرف المنطقة، حيّاً حيّاً</div>
          <div className="city-list">{cities.map((city, index) => <button key={city} onClick={() => quickSearch(city)}>{city}<span>{["١٨٤", "١٢٦", "٨٩", "٥٢", "٦٨", "٣٧"][index]}</span></button>)}</div>
          <div className="strip-note">عقارات متاحة الآن</div>
        </section>

        <section className="discovery-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow"><span /> اختيارات من المنطقة</div>
              <h2>عقارات تستحق <em>أن تراها.</em></h2>
              <p>فرص مختارة بعناية — من بيتٍ بإطلالة إلى أرضٍ لبدايتك القادمة.</p>
            </div>
            <Link href="/properties" className="all-listings">كل العقارات <ArrowLeft size={16} /></Link>
          </div>
          <div className="listing-grid">
            {isLoading ? [1, 2, 3].map((id) => <div className="listing-skeleton" key={id} />) :
              data?.properties?.map((property, index) => (
                <article className="listing-card" key={property.id}>
                  <div className="listing-image">
                    <img src={photoById[property.id] || "/__mockup/images/aseer-ridge.jpg"} alt={property.title} loading="lazy" />
                    <div className="image-wash" />
                    <span className="listing-status">{property.status}</span>
                    <button className={saved.includes(property.id) ? "save-property saved" : "save-property"} onClick={() => toggleSaved(property.id)} aria-label={saved.includes(property.id) ? "إزالة من المحفوظات" : "حفظ العقار"}>
                      <Heart size={18} fill={saved.includes(property.id) ? "currentColor" : "none"} />
                    </button>
                    <span className="listing-price">{money(property.price)} <small>ر.س</small></span>
                  </div>
                  <div className="listing-content">
                    <div className="listing-type">{property.type} <i /> {property.city}</div>
                    <h3>{property.title}</h3>
                    <p className="listing-address"><MapPin size={14} /> {property.district}، {property.city}</p>
                    <div className="listing-meta">
                      <span><Square size={15} /> {money(property.area)} م²</span>
                      {property.bedrooms > 0 && <span><BedDouble size={15} /> {money(property.bedrooms)} غرف</span>}
                      {property.bedrooms === 0 && <span><Compass size={15} /> زاوية مميزة</span>}
                      <span className="listing-views"><Clock3 size={14} /> جديد</span>
                    </div>
                    <div className="listing-actions">
                      <Link href={`/properties/${property.id}`}>تفاصيل العقار <ArrowLeft size={15} /></Link>
                      <Link href={`/market?propertyId=${property.id}`} aria-label="تحليل هذا العقار"><ChartNoAxesCombined size={17} /></Link>
                    </div>
                  </div>
                  {index === 0 && <span className="curated-mark"><Sparkles size={12} /> اختيار المحرر</span>}
                </article>
              ))}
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
            <button className="tool-card tool-yield" onClick={() => setTool("yield")}>
              <span className="tool-icon"><ChartNoAxesCombined size={22} /></span>
              <span className="tool-number">٠١ / استثمار</span>
              <strong>قدّر عائدك الإيجاري</strong>
              <span className="tool-description">أدخل قيمة العقار والإيجار المتوقع، واعرف العائد السنوي التقريبي.</span>
              <span className="tool-cta">احسب العائد <ArrowLeft size={15} /></span>
              <span className="tool-watermark">٪</span>
            </button>
            <button className="tool-card tool-compare" onClick={() => setTool("compare")}>
              <span className="tool-icon"><Home size={22} /></span>
              <span className="tool-number">٠٢ / سكن</span>
              <strong>شراء أم استئجار؟</strong>
              <span className="tool-description">قارن تكلفة عشر سنوات بين الشراء والإيجار، بأرقام تناسب ميزانيتك.</span>
              <span className="tool-cta">قارن الخيارين <ArrowLeft size={15} /></span>
              <span className="tool-watermark">؟</span>
            </button>
            <button className="tool-card tool-checklist" onClick={() => setTool("checklist")}>
              <span className="tool-icon"><ClipboardCheck size={22} /></span>
              <span className="tool-number">٠٣ / زيارة</span>
              <strong>قائمة معاينة العقار</strong>
              <span className="tool-description">قائمة تحفظها وتعود إليها في كل زيارة — من الصك حتى تفاصيل الحي.</span>
              <span className="tool-cta">{checkedCount ? `${money(checkedCount)} من ${money(checklistItems.length)} مكتملة` : "افتح قائمتك"} <ArrowLeft size={15} /></span>
              <span className="tool-watermark">✓</span>
            </button>
          </div>
        </section>

        <section className="market-feature">
          <div className="market-art" aria-hidden="true">
            <div className="contour contour-one" /><div className="contour contour-two" /><div className="contour contour-three" />
            <div className="market-stat"><span>متوسط سعر المتر</span><strong>٢٬٨٤٠ <small>ر.س</small></strong><i><TrendingUp size={13} /> ٤٫٨٪ هذا الربع</i></div>
            <div className="market-pin"><MapPin size={18} /><span>أبها</span></div>
          </div>
          <div className="market-copy">
            <div className="eyebrow market-eyebrow"><span /> خريطة السوق المحلي</div>
            <h2>القرار الجيد يبدأ<br />من <em>صورة أوضح.</em></h2>
            <p>اطّلع على اتجاهات الأسعار والأحياء الأكثر حركة في مدن عسير. بيانات واضحة تساعدك تميّز السعر المناسب والفرصة الحقيقية.</p>
            <Link href="/market" className="market-button">استكشف تحليل السوق <ArrowLeft size={16} /></Link>
            <span className="market-footnote"><ShieldCheck size={14} /> مؤشرات توضيحية مبنية على بيانات السوق المحلي</span>
          </div>
        </section>

        <section className="trust-section">
          <div className="trust-copy">
            <span className="trust-seal"><ShieldCheck size={25} /></span>
            <div><strong>قرارك مطمئن من البداية.</strong><p>تفاصيل واضحة، قوائم منظمة، وتحليل سوق قريب من واقع عسير.</p></div>
          </div>
          <div className="trust-points">
            <div><span>٠١</span><strong>عقارات موثقة</strong><small>تفاصيل أكثر، مفاجآت أقل</small></div>
            <div><span>٠٢</span><strong>سوق محلي</strong><small>نعرف أحياء ومدن المنطقة</small></div>
            <div><span>٠٣</span><strong>أدوات عملية</strong><small>أرقام تساعدك تقرر</small></div>
          </div>
        </section>
      </main>

      <footer className="refined-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="refined-brand"><img src="/__mockup/images/logo.png" alt="" /><span className="brand-copy"><strong>عقارات عسير</strong><small>دليلك إلى بيتٍ في الجبال</small></span></Link>
            <p>مساحتك لاكتشاف العقار المناسب في منطقة عسير — بمعلومات محلية، ونظرة أوضح للسوق.</p>
          </div>
          <div><h4>تصفح</h4><Link href="/properties">كل العقارات</Link><Link href="/map">استكشف المدن</Link><Link href="/market">تحليل السوق</Link></div>
          <div><h4>تواصل</h4><a href="tel:+966500000000">+٩٦٦ ٥٠ ٠٠٠ ٠٠٠٠</a><a href="mailto:info@aseer-realestate.com">info@aseer-realestate.com</a><span>أبها، منطقة عسير</span></div>
          <div className="footer-cta"><span>تبحث عن مشترٍ؟</span><strong>عقارك يستحق<br />المكان المناسب.</strong><Link href="/auth?tab=register">أضف عقارك <ArrowLeft size={15} /></Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} عقارات عسير · جميع الحقوق محفوظة</span><span>من عسير، لأهلها ولكل من يحبها.</span></div>
      </footer>

      <a className="contact-float" href="https://wa.me/966500000000" target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب">
        <span className="contact-mark">↗</span><span>تواصل معنا</span>
      </a>

      {tool && (
        <div className="tool-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setTool(null); }}>
          <section className="tool-modal" role="dialog" aria-modal="true" aria-labelledby="tool-modal-title">
            <button className="modal-close" onClick={() => setTool(null)} aria-label="إغلاق"><X size={19} /></button>
            {tool === "yield" && <>
              <span className="modal-kicker">أداة استثمار · ٠١</span>
              <h2 id="tool-modal-title">قدّر عائدك الإيجاري</h2>
              <p>حساب تقريبي للعائد السنوي الإجمالي، قبل المصروفات.</p>
              <label className="modal-input">قيمة العقار (ر.س)<input inputMode="numeric" type="number" min="0" value={purchasePrice} onChange={(event) => setPurchasePrice(event.target.value)} /></label>
              <label className="modal-input">الإيجار الشهري المتوقع (ر.س)<input inputMode="numeric" type="number" min="0" value={monthlyRent} onChange={(event) => setMonthlyRent(event.target.value)} /></label>
              <div className="result-panel"><span>العائد السنوي التقديري</span><strong>{yieldRate.toLocaleString("ar-SA", { maximumFractionDigits: 1 })}<small>٪</small></strong><p>{money(Number(monthlyRent) * 12)} ر.س دخل إيجاري سنوي</p></div>
              <small className="modal-disclaimer">تقدير إرشادي لا يشمل تكاليف الصيانة أو فترات خلو العقار.</small>
            </>}
            {tool === "compare" && <>
              <span className="modal-kicker">أداة قرار · ٠٢</span>
              <h2 id="tool-modal-title">شراء أم استئجار؟</h2>
              <p>قارن بصورة مبسطة بين تكلفة الشراء والإيجار على مدى عشر سنوات.</p>
              <label className="modal-input">سعر العقار الذي تفكر فيه (ر.س)<input inputMode="numeric" type="number" min="0" value={buyPrice} onChange={(event) => setBuyPrice(event.target.value)} /></label>
              <label className="modal-input">الإيجار الشهري البديل (ر.س)<input inputMode="numeric" type="number" min="0" value={rentCompare} onChange={(event) => setRentCompare(event.target.value)} /></label>
              <div className="compare-result">
                <div><span>شراء · تقدير أولي</span><strong>{money(ownershipCost)} <small>ر.س</small></strong></div>
                <div><span>إيجار · ١٠ سنوات</span><strong>{money(rentingCost)} <small>ر.س</small></strong></div>
              </div>
              <small className="modal-disclaimer">مقارنة مبسطة، لا تشمل التمويل أو تغير قيمة العقار أو المصاريف السنوية.</small>
            </>}
            {tool === "checklist" && <>
              <span className="modal-kicker">قائمة معاينة · ٠٣</span>
              <h2 id="tool-modal-title">زيارة أهدأ، قرار أوضح.</h2>
              <p>علّم على النقاط التي أنجزتها. قائمتك محفوظة هنا أثناء التصفح.</p>
              <div className="checklist-progress"><span>{money(checkedCount)} / {money(checklistItems.length)} نقاط مكتملة</span><i><b style={{ transform: `scaleX(${checkedCount / checklistItems.length})` }} /></i></div>
              <div className="checklist-items">{checklistItems.map((item) => <label key={item} className={checked.includes(item) ? "checklist-item is-checked" : "checklist-item"}>
                <input type="checkbox" checked={checked.includes(item)} onChange={() => setChecked((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])} />
                <span className="fake-check">{checked.includes(item) && <Check size={14} />}</span>{item}
              </label>)}</div>
              <div className="checklist-foot"><CheckCircle2 size={15} /> احتفظ بها مرجعاً في زيارتك القادمة</div>
            </>}
          </section>
        </div>
      )}
    </div>
  );
}
