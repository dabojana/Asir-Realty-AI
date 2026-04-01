import { useState, useEffect, useCallback } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, useMapEvents, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, SlidersHorizontal, TrendingUp, Building2, Layers,
  ZoomIn, Navigation, Search, ChevronLeft, X, BarChart3,
  Flame, Eye, Star, ArrowUpRight
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

// Fix leaflet icon issue in Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ─── Data ───────────────────────────────────────────────────────────────────

interface NeighborhoodData {
  id: number;
  name: string;
  city: string;
  lat: number;
  lng: number;
  avgPricePerSqm: number;
  totalProperties: number;
  demand: "منخفض" | "متوسط" | "مرتفع" | "مرتفع جداً";
  investmentScore: number;
  priceGrowth: number;
  avgPrice: number;
  types: { villa: number; apartment: number; land: number };
}

const NEIGHBORHOODS: NeighborhoodData[] = [
  // أبها
  { id: 1, name: "حي الروضة", city: "أبها", lat: 18.228, lng: 42.497, avgPricePerSqm: 4200, totalProperties: 45, demand: "مرتفع جداً", investmentScore: 9.1, priceGrowth: 11.2, avgPrice: 1250000, types: { villa: 55, apartment: 30, land: 15 } },
  { id: 2, name: "حي النزهة", city: "أبها", lat: 18.219, lng: 42.503, avgPricePerSqm: 3800, totalProperties: 38, demand: "مرتفع", investmentScore: 8.4, priceGrowth: 9.5, avgPrice: 980000, types: { villa: 40, apartment: 45, land: 15 } },
  { id: 3, name: "حي الورود", city: "أبها", lat: 18.207, lng: 42.512, avgPricePerSqm: 3200, totalProperties: 52, demand: "متوسط", investmentScore: 7.2, priceGrowth: 7.8, avgPrice: 780000, types: { villa: 35, apartment: 40, land: 25 } },
  { id: 4, name: "حي الأندلس", city: "أبها", lat: 18.198, lng: 42.490, avgPricePerSqm: 2800, totalProperties: 29, demand: "متوسط", investmentScore: 6.8, priceGrowth: 6.2, avgPrice: 650000, types: { villa: 25, apartment: 35, land: 40 } },
  { id: 5, name: "حي المحمدية", city: "أبها", lat: 18.237, lng: 42.524, avgPricePerSqm: 2400, totalProperties: 21, demand: "منخفض", investmentScore: 5.9, priceGrowth: 4.1, avgPrice: 520000, types: { villa: 20, apartment: 30, land: 50 } },
  { id: 6, name: "حي الخالدية", city: "أبها", lat: 18.225, lng: 42.487, avgPricePerSqm: 3500, totalProperties: 33, demand: "مرتفع", investmentScore: 8.0, priceGrowth: 8.9, avgPrice: 870000, types: { villa: 45, apartment: 35, land: 20 } },
  { id: 7, name: "حي المنهل", city: "أبها", lat: 18.212, lng: 42.517, avgPricePerSqm: 3100, totalProperties: 27, demand: "متوسط", investmentScore: 7.1, priceGrowth: 7.0, avgPrice: 720000, types: { villa: 30, apartment: 45, land: 25 } },
  { id: 8, name: "حي النسيم", city: "أبها", lat: 18.210, lng: 42.498, avgPricePerSqm: 3650, totalProperties: 41, demand: "مرتفع", investmentScore: 8.2, priceGrowth: 9.1, avgPrice: 910000, types: { villa: 42, apartment: 38, land: 20 } },

  // خميس مشيط
  { id: 9, name: "حي العزيزية", city: "خميس مشيط", lat: 18.308, lng: 42.738, avgPricePerSqm: 3600, totalProperties: 55, demand: "مرتفع جداً", investmentScore: 8.9, priceGrowth: 8.2, avgPrice: 950000, types: { villa: 50, apartment: 35, land: 15 } },
  { id: 10, name: "حي الراقي", city: "خميس مشيط", lat: 18.300, lng: 42.720, avgPricePerSqm: 3100, totalProperties: 42, demand: "مرتفع", investmentScore: 7.8, priceGrowth: 7.5, avgPrice: 820000, types: { villa: 40, apartment: 42, land: 18 } },
  { id: 11, name: "حي المطار", city: "خميس مشيط", lat: 18.315, lng: 42.750, avgPricePerSqm: 2700, totalProperties: 31, demand: "متوسط", investmentScore: 6.9, priceGrowth: 5.8, avgPrice: 680000, types: { villa: 30, apartment: 40, land: 30 } },
  { id: 12, name: "حي الصفاء", city: "خميس مشيط", lat: 18.295, lng: 42.712, avgPricePerSqm: 2900, totalProperties: 28, demand: "متوسط", investmentScore: 7.0, priceGrowth: 6.5, avgPrice: 730000, types: { villa: 35, apartment: 38, land: 27 } },

  // النماص
  { id: 13, name: "وسط النماص", city: "النماص", lat: 19.124, lng: 42.131, avgPricePerSqm: 1800, totalProperties: 18, demand: "مرتفع", investmentScore: 8.8, priceGrowth: 13.5, avgPrice: 380000, types: { villa: 35, apartment: 25, land: 40 } },
  { id: 14, name: "حي الزهور", city: "النماص", lat: 19.130, lng: 42.125, avgPricePerSqm: 1600, totalProperties: 12, demand: "متوسط", investmentScore: 7.5, priceGrowth: 10.2, avgPrice: 320000, types: { villa: 25, apartment: 20, land: 55 } },

  // بيشة
  { id: 15, name: "وسط بيشة", city: "بيشة", lat: 19.994, lng: 42.599, avgPricePerSqm: 2200, totalProperties: 24, demand: "متوسط", investmentScore: 6.5, priceGrowth: 5.2, avgPrice: 460000, types: { villa: 30, apartment: 30, land: 40 } },
  { id: 16, name: "حي الإسكان", city: "بيشة", lat: 20.001, lng: 42.590, avgPricePerSqm: 1900, totalProperties: 16, demand: "منخفض", investmentScore: 5.8, priceGrowth: 3.8, avgPrice: 390000, types: { villa: 20, apartment: 25, land: 55 } },

  // محايل عسير
  { id: 17, name: "وسط محايل", city: "محايل عسير", lat: 18.545, lng: 42.060, avgPricePerSqm: 2000, totalProperties: 19, demand: "متوسط", investmentScore: 6.9, priceGrowth: 6.8, avgPrice: 420000, types: { villa: 28, apartment: 32, land: 40 } },
];

const CITIES = ["الكل", "أبها", "خميس مشيط", "النماص", "بيشة", "محايل عسير"];

const CITY_CENTERS: Record<string, [number, number]> = {
  "الكل": [18.5, 42.5],
  "أبها": [18.2164, 42.5053],
  "خميس مشيط": [18.3044, 42.7291],
  "النماص": [19.1242, 42.1305],
  "بيشة": [19.9942, 42.5987],
  "محايل عسير": [18.5453, 42.0603],
};

const CITY_ZOOM: Record<string, number> = {
  "الكل": 8,
  "أبها": 12,
  "خميس مشيط": 12,
  "النماص": 12,
  "بيشة": 12,
  "محايل عسير": 12,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getPriceColor(pricePerSqm: number): string {
  if (pricePerSqm >= 4000) return "#DC2626"; // red
  if (pricePerSqm >= 3500) return "#F97316"; // orange
  if (pricePerSqm >= 3000) return "#EAB308"; // yellow
  if (pricePerSqm >= 2500) return "#22C55E"; // green
  return "#3B82F6"; // blue
}

function getDemandColor(demand: string): string {
  switch (demand) {
    case "مرتفع جداً": return "bg-red-100 text-red-700 border-red-200";
    case "مرتفع": return "bg-orange-100 text-orange-700 border-orange-200";
    case "متوسط": return "bg-yellow-100 text-yellow-700 border-yellow-200";
    default: return "bg-blue-100 text-blue-700 border-blue-200";
  }
}

function getScoreColor(score: number): string {
  if (score >= 8.5) return "text-emerald-600";
  if (score >= 7) return "text-orange-500";
  return "text-red-500";
}

// ─── Map fly-to control ──────────────────────────────────────────────────────

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom]);
  return null;
}

// ─── Heat map layer using CircleMarkers ──────────────────────────────────────

function HeatMap({ neighborhoods, mode }: { neighborhoods: NeighborhoodData[]; mode: "price" | "demand" | "investment" }) {
  return (
    <>
      {neighborhoods.map(n => {
        const baseColor = mode === "price"
          ? getPriceColor(n.avgPricePerSqm)
          : mode === "demand"
          ? (n.demand === "مرتفع جداً" ? "#DC2626" : n.demand === "مرتفع" ? "#F97316" : n.demand === "متوسط" ? "#EAB308" : "#3B82F6")
          : (n.investmentScore >= 8.5 ? "#00A350" : n.investmentScore >= 7 ? "#EAB308" : "#F97316");

        const size = Math.max(500, n.totalProperties * 18);

        return (
          <CircleMarker
            key={`heat-${n.id}`}
            center={[n.lat, n.lng]}
            radius={Math.sqrt(n.totalProperties) * 3.5 + 20}
            fillColor={baseColor}
            fillOpacity={0.28}
            color={baseColor}
            weight={0}
          />
        );
      })}
      {/* Outer glow rings */}
      {neighborhoods.filter(n => n.demand === "مرتفع جداً" || n.demand === "مرتفع").map(n => (
        <CircleMarker
          key={`glow-${n.id}`}
          center={[n.lat, n.lng]}
          radius={Math.sqrt(n.totalProperties) * 5 + 30}
          fillColor={getPriceColor(n.avgPricePerSqm)}
          fillOpacity={0.08}
          color="transparent"
          weight={0}
        />
      ))}
    </>
  );
}

// ─── Property markers ─────────────────────────────────────────────────────────

function NeighborhoodMarkers({
  neighborhoods,
  onSelect,
  selected,
}: {
  neighborhoods: NeighborhoodData[];
  onSelect: (n: NeighborhoodData | null) => void;
  selected: NeighborhoodData | null;
}) {
  return (
    <>
      {neighborhoods.map(n => {
        const isSelected = selected?.id === n.id;
        const color = getPriceColor(n.avgPricePerSqm);

        return (
          <CircleMarker
            key={`marker-${n.id}`}
            center={[n.lat, n.lng]}
            radius={isSelected ? 14 : 10}
            fillColor={color}
            fillOpacity={0.95}
            color="white"
            weight={isSelected ? 3 : 2}
            eventHandlers={{
              click: () => onSelect(isSelected ? null : n),
            }}
          >
            <Tooltip permanent direction="top" className="custom-tooltip" offset={[0, -8]}>
              <div className="bg-white px-2 py-1 rounded-lg shadow-lg border border-gray-100 text-xs font-bold text-gray-800 whitespace-nowrap">
                {n.name}
              </div>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function MapView() {
  const [selectedCity, setSelectedCity] = useState("الكل");
  const [heatMode, setHeatMode] = useState<"price" | "demand" | "investment">("price");
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<NeighborhoodData | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"score" | "price" | "growth">("score");

  const filtered = NEIGHBORHOODS
    .filter(n => selectedCity === "الكل" || n.city === selectedCity)
    .filter(n => !searchQuery || n.name.includes(searchQuery) || n.city.includes(searchQuery))
    .sort((a, b) => {
      if (sortBy === "score") return b.investmentScore - a.investmentScore;
      if (sortBy === "price") return b.avgPricePerSqm - a.avgPricePerSqm;
      return b.priceGrowth - a.priceGrowth;
    });

  const mapCenter = CITY_CENTERS[selectedCity] ?? [18.5, 42.5];
  const mapZoom = CITY_ZOOM[selectedCity] ?? 8;

  const avgScore = filtered.length
    ? (filtered.reduce((s, n) => s + n.investmentScore, 0) / filtered.length).toFixed(1)
    : "—";

  const totalProps = filtered.reduce((s, n) => s + n.totalProperties, 0);

  const avgPrice = filtered.length
    ? Math.round(filtered.reduce((s, n) => s + n.avgPricePerSqm, 0) / filtered.length)
    : 0;

  return (
    <div className="pt-20 h-screen flex flex-col overflow-hidden bg-background">

      {/* Top Control Bar */}
      <div className="flex-none bg-white border-b border-border px-4 py-2.5 flex items-center gap-3 z-10 shadow-sm">
        <div className="flex items-center gap-2 text-primary font-bold">
          <MapPin className="w-5 h-5" />
          <span className="font-display text-sm hidden sm:block">خريطة عسير الحرارية</span>
        </div>

        <div className="h-5 w-px bg-border" />

        {/* City Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto flex-nowrap scrollbar-hide">
          {CITIES.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCity === city
                  ? "bg-primary text-white"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="h-5 w-px bg-border" />

        {/* Heat Map Mode */}
        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          {([
            { val: "price", label: "السعر", icon: Flame },
            { val: "demand", label: "الطلب", icon: TrendingUp },
            { val: "investment", label: "الاستثمار", icon: Star },
          ] as const).map(({ val, label, icon: Icon }) => (
            <button
              key={val}
              onClick={() => setHeatMode(val)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                heatMode === val
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="ms-auto flex items-center gap-2">
          {/* KPIs mini bar */}
          <div className="hidden lg:flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">{filtered.length} حي</span>
              <span className="font-bold text-foreground">/ {totalProps} عقار</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-primary" />
              <span className="text-muted-foreground">متوسط المتر:</span>
              <span className="font-bold text-foreground">{avgPrice.toLocaleString("ar-SA")} ر.س</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-primary" />
              <span className="text-muted-foreground">مؤشر الاستثمار:</span>
              <span className={`font-bold ${getScoreColor(parseFloat(avgScore))}`}>{avgScore}/10</span>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(s => !s)}
            className={`p-2 rounded-lg border transition-colors ${sidebarOpen ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Map + Sidebar */}
      <div className="flex flex-1 overflow-hidden relative">

        {/* Map */}
        <div className="flex-1 relative z-0">
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ height: "100%", width: "100%" }}
            zoomControl={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              className="map-tiles"
            />

            <MapController center={mapCenter} zoom={mapZoom} />
            <HeatMap neighborhoods={filtered} mode={heatMode} />
            <NeighborhoodMarkers
              neighborhoods={filtered}
              onSelect={setSelectedNeighborhood}
              selected={selectedNeighborhood}
            />
          </MapContainer>

          {/* Legend */}
          <div className="absolute bottom-4 end-4 z-[999] bg-white/95 backdrop-blur-sm border border-border rounded-xl p-3 shadow-lg">
            <div className="text-xs font-bold text-foreground mb-2">
              {heatMode === "price" ? "سعر المتر المربع" : heatMode === "demand" ? "مستوى الطلب" : "مؤشر الاستثمار"}
            </div>
            {heatMode === "price" ? (
              <div className="space-y-1">
                {[
                  { color: "#DC2626", label: "+٤,٠٠٠ ر.س" },
                  { color: "#F97316", label: "٣,٥٠٠ – ٤,٠٠٠ ر.س" },
                  { color: "#EAB308", label: "٣,٠٠٠ – ٣,٥٠٠ ر.س" },
                  { color: "#22C55E", label: "٢,٥٠٠ – ٣,٠٠٠ ر.س" },
                  { color: "#3B82F6", label: "أقل من ٢,٥٠٠ ر.س" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            ) : heatMode === "demand" ? (
              <div className="space-y-1">
                {[
                  { color: "#DC2626", label: "مرتفع جداً" },
                  { color: "#F97316", label: "مرتفع" },
                  { color: "#EAB308", label: "متوسط" },
                  { color: "#3B82F6", label: "منخفض" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                {[
                  { color: "#00A350", label: "ممتاز (٨.٥+)" },
                  { color: "#EAB308", label: "جيد (٧ – ٨.٥)" },
                  { color: "#F97316", label: "متوسط (أقل من ٧)" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Zoom controls */}
          <div className="absolute top-4 start-4 z-[999] flex flex-col gap-1">
            <button
              className="w-9 h-9 bg-white border border-border rounded-lg flex items-center justify-center shadow-sm hover:border-primary/30 transition-colors text-foreground font-bold text-lg"
              onClick={() => {}}
            >+</button>
            <button
              className="w-9 h-9 bg-white border border-border rounded-lg flex items-center justify-center shadow-sm hover:border-primary/30 transition-colors text-foreground font-bold text-lg"
              onClick={() => {}}
            >−</button>
          </div>

          {/* Selected neighborhood popup on map */}
          <AnimatePresence>
            {selectedNeighborhood && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute bottom-4 start-4 z-[999] w-72 bg-white border border-border rounded-2xl shadow-2xl p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-foreground font-display">{selectedNeighborhood.name}</h3>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-primary" />
                      {selectedNeighborhood.city}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedNeighborhood(null)}
                    className="p-1 hover:bg-muted rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-muted/40 rounded-xl p-2.5">
                    <div className="text-xs text-muted-foreground mb-0.5">سعر المتر</div>
                    <div className="font-black text-sm" style={{ color: getPriceColor(selectedNeighborhood.avgPricePerSqm) }}>
                      {selectedNeighborhood.avgPricePerSqm.toLocaleString("ar-SA")} ر.س
                    </div>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-2.5">
                    <div className="text-xs text-muted-foreground mb-0.5">مؤشر الاستثمار</div>
                    <div className={`font-black text-sm ${getScoreColor(selectedNeighborhood.investmentScore)}`}>
                      {selectedNeighborhood.investmentScore}/10
                    </div>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-2.5">
                    <div className="text-xs text-muted-foreground mb-0.5">نمو الأسعار</div>
                    <div className="font-black text-sm text-emerald-600">+{selectedNeighborhood.priceGrowth}٪</div>
                  </div>
                  <div className="bg-muted/40 rounded-xl p-2.5">
                    <div className="text-xs text-muted-foreground mb-0.5">عدد العقارات</div>
                    <div className="font-black text-sm text-foreground">{selectedNeighborhood.totalProperties}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full border ${getDemandColor(selectedNeighborhood.demand)}`}>
                    طلب {selectedNeighborhood.demand}
                  </span>
                  <div className="text-xs text-muted-foreground">
                    متوسط: <span className="font-bold text-foreground">{formatCurrency(selectedNeighborhood.avgPrice)}</span>
                  </div>
                </div>

                {/* Type distribution bar */}
                <div className="mt-3">
                  <div className="text-xs text-muted-foreground mb-1.5">توزيع العقارات</div>
                  <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
                    <div className="bg-emerald-500 rounded-full" style={{ width: `${selectedNeighborhood.types.villa}%` }} title={`فيلا ${selectedNeighborhood.types.villa}%`} />
                    <div className="bg-blue-500 rounded-full" style={{ width: `${selectedNeighborhood.types.apartment}%` }} title={`شقة ${selectedNeighborhood.types.apartment}%`} />
                    <div className="bg-purple-500 rounded-full" style={{ width: `${selectedNeighborhood.types.land}%` }} title={`أرض ${selectedNeighborhood.types.land}%`} />
                  </div>
                  <div className="flex gap-3 mt-1.5">
                    {[
                      { color: "bg-emerald-500", label: "فيلا", val: selectedNeighborhood.types.villa },
                      { color: "bg-blue-500", label: "شقة", val: selectedNeighborhood.types.apartment },
                      { color: "bg-purple-500", label: "أرض", val: selectedNeighborhood.types.land },
                    ].map(t => (
                      <div key={t.label} className="flex items-center gap-1 text-xs text-muted-foreground">
                        <div className={`w-2 h-2 rounded-full ${t.color}`} />
                        {t.label}: {t.val}٪
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-none bg-white border-s border-border overflow-hidden z-10"
            >
              <div className="w-80 h-full flex flex-col">
                {/* Sidebar Header */}
                <div className="p-4 border-b border-border">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-bold font-display text-foreground">تحليل الأحياء</h2>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{filtered.length} حي</span>
                  </div>

                  {/* Search */}
                  <div className="relative mb-3">
                    <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="ابحث عن حي..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full bg-muted border border-transparent rounded-xl py-2 ps-8 pe-3 text-sm text-foreground focus:outline-none focus:border-primary placeholder:text-muted-foreground"
                    />
                  </div>

                  {/* Sort */}
                  <div className="flex gap-1.5">
                    {([
                      { val: "score", label: "الأعلى استثماراً" },
                      { val: "price", label: "الأغلى" },
                      { val: "growth", label: "الأسرع نمواً" },
                    ] as const).map(({ val, label }) => (
                      <button
                        key={val}
                        onClick={() => setSortBy(val)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          sortBy === val
                            ? "bg-primary text-white"
                            : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stats Strip */}
                <div className="grid grid-cols-3 border-b border-border">
                  {[
                    { label: "أحياء", value: filtered.length.toString() },
                    { label: "عقار", value: totalProps.toString() },
                    { label: "مؤشر", value: `${avgScore}/10` },
                  ].map(s => (
                    <div key={s.label} className="text-center py-2.5 px-2">
                      <div className="text-sm font-black text-foreground">{s.value}</div>
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Neighborhood List */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {filtered.map((n, i) => {
                    const isSelected = selectedNeighborhood?.id === n.id;
                    const color = getPriceColor(n.avgPricePerSqm);
                    return (
                      <motion.div
                        key={n.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onClick={() => setSelectedNeighborhood(isSelected ? null : n)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/30 hover:bg-muted/30"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                              <span className="font-bold text-sm text-foreground">{n.name}</span>
                            </div>
                            <div className="text-xs text-muted-foreground mt-0.5">{n.city}</div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full border ${getDemandColor(n.demand)}`}>
                              {n.demand}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <div className="text-xs text-muted-foreground">سعر م²</div>
                            <div className="text-xs font-bold text-foreground">{n.avgPricePerSqm.toLocaleString("ar-SA")}</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground">النمو</div>
                            <div className="text-xs font-bold text-emerald-600">+{n.priceGrowth}٪</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground">المؤشر</div>
                            <div className={`text-xs font-bold ${getScoreColor(n.investmentScore)}`}>{n.investmentScore}/10</div>
                          </div>
                        </div>

                        {/* Score bar */}
                        <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${n.investmentScore * 10}%`, backgroundColor: color }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
