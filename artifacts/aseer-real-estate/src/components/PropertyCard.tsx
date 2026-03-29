import { Link } from "wouter";
import { MapPin, Bed, Bath, Square, Heart, Eye, BrainCircuit, ArrowLeft } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Property } from "@workspace/api-client-react";
import { useToggleFavorite } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

interface PropertyCardProps {
  property: Property;
}

const statusColors: Record<string, string> = {
  "للبيع": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "للإيجار": "bg-blue-50 text-blue-700 border-blue-200",
  "مباع": "bg-gray-50 text-gray-600 border-gray-200",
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
          variant: "default"
        });
      }
    }
  });

  const mainImage = property.images?.[0] || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop";
  const statusClass = statusColors[property.status] || "bg-gray-50 text-gray-600 border-gray-200";

  return (
    <div className="group bg-white rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/8 hover:-translate-y-1 hover:border-primary/30">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={mainImage} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5">
          <span className="px-2.5 py-1 text-xs font-bold bg-primary text-white rounded-lg shadow-sm">
            {property.type}
          </span>
          <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${statusClass}`}>
            {property.status}
          </span>
        </div>

        {/* Favorite Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleFavMutation.mutate({ id: property.id });
          }}
          disabled={toggleFavMutation.isPending}
          className="absolute top-3 end-3 p-2 rounded-xl bg-white/90 backdrop-blur-sm border border-white shadow-sm hover:scale-110 transition-all z-10"
        >
          <Heart className={`w-4 h-4 transition-colors ${property.isFavorited ? "fill-red-500 text-red-500" : "text-gray-500"}`} />
        </button>
        
        {/* Views */}
        {property.views && (
          <div className="absolute bottom-3 end-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm text-white text-xs">
            <Eye className="w-3 h-3" />
            <span>{property.views}</span>
          </div>
        )}
      </div>

      <div className="p-4">
        {/* Title & Location */}
        <div className="mb-3">
          <h3 className="font-display font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors mb-1">
            {property.title}
          </h3>
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-3.5 h-3.5 me-1 text-primary flex-shrink-0" />
            <span className="truncate">{property.city}{property.district ? ` - ${property.district}` : ""}</span>
          </div>
        </div>

        {/* Price */}
        <div className="text-xl font-black text-primary font-display mb-3">
          {formatCurrency(property.price)}
          {property.status === "للإيجار" && <span className="text-sm font-normal text-muted-foreground mr-1">/سنة</span>}
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-muted/50 rounded-xl mb-4">
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <Square className="w-4 h-4 text-primary/70" />
            <span className="text-xs font-medium">{property.area} م²</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-muted-foreground border-x border-border">
            <Bed className="w-4 h-4 text-primary/70" />
            <span className="text-xs font-medium">{property.bedrooms || '-'} غرف</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <Bath className="w-4 h-4 text-primary/70" />
            <span className="text-xs font-medium">{property.bathrooms || '-'} حمام</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/properties/${property.id}`} className="flex flex-1 items-center justify-center gap-1.5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors">
            عرض التفاصيل
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <Link href={`/market?propertyId=${property.id}`} className="p-2.5 rounded-xl border border-primary/30 text-primary hover:bg-primary/5 transition-colors" title="تحليل ذكاء اصطناعي">
            <BrainCircuit className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}