
import { MapPin, Plane, CalendarCheck, Wallet } from "lucide-react";
import useAuth from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    ["Total Trips", "12", MapPin, "text-blue-600"],
    ["Flights Booked", "08", Plane, "text-green-600"],
    ["Bookings", "15", CalendarCheck, "text-purple-600"],
    ["Total Spent", "₹85,000", Wallet, "text-orange-600"]
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-gray-500 mt-2">
        Welcome back, {user?.name || "Traveler"}!
      </p>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">
        {stats.map(([title, value, Icon, color]) => (
          <div key={title} className="bg-white p-6 rounded-xl shadow-sm">
            <Icon className={color} size={30} />
            <p className="text-gray-500 mt-4">{title}</p>
            <h2 className="text-2xl font-bold mt-2">{value}</h2>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 mt-8 shadow-sm">
        <h2 className="text-xl font-bold">Recent Activity</h2>
        {[
          "Flight booking to Dubai",
          "Hotel reservation in Paris",
          "Trip to Bali scheduled"
        ].map(item => (
          <div key={item} className="border-b py-4 text-gray-600">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
