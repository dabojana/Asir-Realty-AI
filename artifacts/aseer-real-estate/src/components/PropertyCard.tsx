import { Link } from "wouter";
import { MapPin, Bed, Bath, Square, Heart, Eye, BrainCircuit, ArrowLeft } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Property } from "@workspace/api-client-react";
import { useToggleFavorite } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

interface PropertyCardProps {
  property: Property;
}

const STATUS_CONFIG: Record<string, { className: string }> = {
  "للبيع": { className: "bg-emerald-500 text-white" },
  "للإيجار": { className: "bg-blue-500 text-white" },
  "مباع": { className: "bg-gray-400 text-white" },
};

export function PropertyCard({ property }: PropertyCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const toggleFavMutation = useToggleFavorite({
    mutation: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
        queryClient.invalidateQueries({ queryKey: [`/api/properties/${property.id}`] });
        toast({
          title: data.isFavorited ? "تمت الإضافة للمفضلة ❤️" : "تمت الإزالة من المفضلة",
          variant: "default",
        });
      },
    },
  });

  const mainImage =
    property.images?.[0] ||
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop";
  const statusCfg = STATUS_CONFIG[property.status] || { className: "bg-gray-400 text-white" };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/8 hover:border-primary/20 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden flex-shrink-0">
        <img
          src={mainImage}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Status & Type badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5">
          <span className={`px-2.5 py-1 text-xs font-bold rounded-lg shadow-sm ${statusCfg.className}`}>
            {property.status}
          </span>
          <span className="px-2.5 py-1 text-xs font-bold bg-black/50 text-white rounded-lg backdrop-blur-sm">
            {property.type}
          </span>
        </div>

        {/* Favorite */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavMutation.mutate({ id: property.id });
          }}
          disabled={toggleFavMutation.isPending}
          className="absolute top-3 end-3 p-2 rounded-xl bg-white/90 backdrop-blur-sm border border-white/60 shadow-sm hover:scale-110 transition-all z-10"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              property.isFavorited ? "fill-red-500 text-red-500" : "text-gray-500"
            }`}
          />
        </button>

        {/* Views */}
        {property.views ? (
          <div className="absolute bottom-3 end-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm text-white text-xs font-medium">
            <Eye className="w-3 h-3" />
            <span>{property.views}</span>
          </div>
        ) : null}

        {/* Price on image */}
        <div className="absolute bottom-3 start-3">
          <div className="text-lg font-black text-white font-display drop-shadow-md leading-tight">
            {formatCurrency(property.price)}
            {property.status === "للإيجار" && (
              <span className="text-xs font-normal text-white/80 ms-1">/سنة</span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title & Location */}
        <div className="mb-3">
          <h3 className="font-display font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors mb-1 text-[15px]">
            {property.title}
          </h3>
          <div className="flex items-center text-muted-foreground text-xs">
            <MapPin className="w-3.5 h-3.5 me-1 text-primary flex-shrink-0" />
            <span className="truncate">
              {property.city}
              {property.district ? ` · ${property.district}` : ""}
            </span>
          </div>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-0 bg-muted/40 rounded-xl overflow-hidden border border-border/50 mb-4 divide-x divide-border/50 rtl:divide-x-reverse">
          <div className="flex flex-col items-center gap-0.5 text-muted-foreground flex-1 py-2.5">
            <Square className="w-3.5 h-3.5 text-primary/70" />
            <span className="text-[11px] font-semibold">{property.area} م²</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 text-muted-foreground flex-1 py-2.5">
            <Bed className="w-3.5 h-3.5 text-primary/70" />
            <span className="text-[11px] font-semibold">{property.bedrooms || "–"} غرف</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 text-muted-foreground flex-1 py-2.5">
            <Bath className="w-3.5 h-3.5 text-primary/70" />
            <span className="text-[11px] font-semibold">{property.bathrooms || "–"} حمام</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <Link
            href={`/properties/${property.id}`}
            className="flex flex-1 items-center justify-center gap-1.5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors shadow-sm shadow-primary/15"
          >
            عرض التفاصيل
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/market?propertyId=${property.id}`}
            className="p-2.5 rounded-xl border border-primary/25 text-primary hover:bg-primary/8 hover:border-primary/50 transition-all"
            title="تحليل ذكاء اصطناعي"
          >
            <BrainCircuit className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
