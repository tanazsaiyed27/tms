
import HotelCard from "../components/HotelCard";

const hotels = [
  { name: "Ocean Paradise Resort", location: "Bali", rating: 4.9, price: 8500,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800" },
  { name: "Luxury Palace Hotel", location: "Dubai", rating: 4.8, price: 12000,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
  { name: "Mountain View Resort", location: "Switzerland", rating: 4.7, price: 15000,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" }
];

export default function Hotels() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Find Your Perfect Hotel</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {hotels.map(h => <HotelCard key={h.name} hotel={h} />)}
      </div>
    </div>
  );
}
