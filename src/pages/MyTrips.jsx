
import { MapPin, CalendarDays } from "lucide-react";

const trips = [
  { place: "Dubai", date: "15 Dec - 20 Dec 2026", status: "Upcoming" },
  { place: "Paris", date: "22 Dec - 28 Dec 2026", status: "Upcoming" },
  { place: "Bali", date: "10 Oct - 15 Oct 2026", status: "Completed" }
];

export default function MyTrips() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Trips</h1>
      <div className="grid md:grid-cols-2 gap-5">
        {trips.map(t => (
          <div key={t.place} className="bg-white p-6 rounded-xl shadow-sm">
            <MapPin className="text-blue-600" size={30} />
            <h2 className="text-xl font-bold mt-4">{t.place}</h2>
            <p className="flex gap-2 items-center text-gray-500 mt-3">
              <CalendarDays size={17} /> {t.date}
            </p>
            <span className="inline-block mt-4 bg-blue-100 text-blue-700 px-4 py-1 rounded-full">
              {t.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
