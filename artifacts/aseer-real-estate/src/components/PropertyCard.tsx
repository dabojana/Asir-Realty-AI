import { Link } from "wouter";
import { MapPin, Bed, Bath, Square, Heart, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Property } from "@workspace/api-client-react";
import { useToggleFavorite } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const toggleFavMutation = useToggleFavorite({
    mutation: {
      onSuccess: (data) => {
        // In a real app, we'd aggressively invalidate or optimistically update
        queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
        queryClient.invalidateQueries({ queryKey: [`/api/properties/${property.id}`] });
        toast({
          title: data.isFavorited ? "تمت الإضافة للمفضلة" : "تمت الإزالة من المفضلة",
          variant: "default"
        });
      }
    }
  });

  const mainImage = property.images?.[0] || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop";

  return (
    <div className="group glass-panel border border-white/5 hover:border-primary/50 overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(0,163,80,0.2)] hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* fallback stock image interior modern */}
        <img 
          src={mainImage} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
        
        <div className="absolute top-4 start-4 flex flex-col gap-2">
          <span className="px-3 py-1 text-xs font-bold bg-primary/90 text-white backdrop-blur-md rounded-full border border-white/20 shadow-lg">
            {property.type}
          </span>
          <span className="px-3 py-1 text-xs font-medium bg-black/60 text-white backdrop-blur-md rounded-full border border-white/10">
            {property.status}
          </span>
        </div>

        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleFavMutation.mutate({ id: property.id });
          }}
          disabled={toggleFavMutation.isPending}
          className="absolute top-4 end-4 p-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 transition-colors z-10"
        >
          <Heart className={`w-5 h-5 transition-colors ${property.isFavorited ? "fill-red-500 text-red-500" : "text-white"}`} />
        </button>

        <div className="absolute bottom-4 start-4 end-4">
          <h3 className="text-xl font-display font-bold text-white mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          <div className="flex items-center text-gray-300 text-sm">
            <MapPin className="w-4 h-4 me-1 text-primary" />
            <span className="truncate">{property.city} - {property.district}</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="text-2xl font-bold text-primary font-display mb-4 text-glow">
          {formatCurrency(property.price)}
        </div>

        <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-4 mb-4">
          <div className="flex flex-col items-center justify-center text-muted-foreground">
            <Square className="w-5 h-5 mb-1 opacity-70" />
            <span className="text-sm">{property.area} م²</span>
          </div>
          <div className="flex flex-col items-center justify-center text-muted-foreground border-s border-e border-white/10">
            <Bed className="w-5 h-5 mb-1 opacity-70" />
            <span className="text-sm">{property.bedrooms || '-'} غرف</span>
          </div>
          <div className="flex flex-col items-center justify-center text-muted-foreground">
            <Bath className="w-5 h-5 mb-1 opacity-70" />
            <span className="text-sm">{property.bathrooms || '-'} حمام</span>
          </div>
        </div>

        <Link href={`/properties/${property.id}`}>
          <a className="block w-full text-center py-2.5 rounded-xl bg-white/5 hover:bg-primary/20 text-foreground hover:text-primary font-bold transition-colors border border-white/10 hover:border-primary/30">
            التفاصيل الكاملة
          </a>
        </Link>
      </div>
    </div>
  );
}
