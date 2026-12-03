
import { Star, MapPin } from "lucide-react";

export default function HotelCard({ hotel }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <img src={hotel.image} alt={hotel.name}
        className="w-full h-52 object-cover" />
      <div className="p-5">
        <h3 className="text-xl font-bold">{hotel.name}</h3>
        <p className="text-gray-500 flex gap-1 mt-2">
          <MapPin size={16} /> {hotel.location}
        </p>
        <p className="text-amber-500 flex gap-1 mt-2">
          <Star size={17} fill="currentColor" /> {hotel.rating}
        </p>
        <p className="text-blue-600 font-bold mt-4">
          ₹{hotel.price} / night
        </p>
      </div>
    </div>
  );
}
