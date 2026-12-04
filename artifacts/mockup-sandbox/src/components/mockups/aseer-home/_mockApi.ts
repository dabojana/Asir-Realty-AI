export interface PreviewProperty {
  id: number;
  title: string;
  type: string;
  status: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  city: string;
  district: string;
  images: string[];
  isFavorited: boolean;
  views: number;
}

const properties: PreviewProperty[] = [
  {
    id: 1,
    title: "فيلا عصرية بإطلالة على جبال أبها",
    type: "فيلا",
    status: "للبيع",
    price: 1850000,
    area: 340,
    bedrooms: 5,
    bathrooms: 4,
    city: "أبها",
    district: "حي السروات",
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&h=560&fit=crop"],
    isFavorited: false,
    views: 1240,
  },
  {
    id: 2,
    title: "شقة واسعة قريبة من الخدمات",
    type: "شقة",
    status: "للبيع",
    price: 620000,
    area: 165,
    bedrooms: 3,
    bathrooms: 2,
    city: "خميس مشيط",
    district: "حي الراقي",
    images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&h=560&fit=crop"],
    isFavorited: true,
    views: 876,
  },
  {
    id: 3,
    title: "أرض سكنية في موقع واعد",
    type: "أرض",
    status: "للبيع",
    price: 480000,
    area: 600,
    bedrooms: 0,
    bathrooms: 0,
    city: "بيشة",
    district: "المخطط الشمالي",
    images: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&h=560&fit=crop"],
    isFavorited: false,
    views: 542,
  },
];

export function useListProperties(_params?: { limit?: number }) {
  return { data: { properties }, isLoading: false };
}
