
import { MapPin, Star } from "lucide-react";

export default function DestinationCard({ destination }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition">
      <img src={destination.image} alt={destination.name}
        className="w-full h-56 object-cover" />
      <div className="p-5">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold">{destination.name}</h3>
          <span className="flex items-center gap-1 text-amber-500">
            <Star size={16} fill="currentColor" /> {destination.rating}
          </span>
        </div>
        <p className="text-gray-500 flex items-center gap-1 mt-2">
          <MapPin size={16} /> {destination.country}
        </p>
        <div className="flex justify-between mt-5 items-center">
          <p className="text-blue-600 font-bold">{destination.price}</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            onClick={() => alert(`Selected ${destination.name}`)}>
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}
