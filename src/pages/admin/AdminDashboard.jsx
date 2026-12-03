
import { Users, Plane, CalendarCheck, IndianRupee } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    ["Total Users", "1,250", Users],
    ["Total Bookings", "850", CalendarCheck],
    ["Total Trips", "420", Plane],
    ["Revenue", "₹12,50,000", IndianRupee]
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="text-gray-500 mt-2">Manage your travel platform.</p>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">
        {stats.map(([name, value, Icon]) => (
          <div key={name} className="bg-white p-6 rounded-xl shadow-sm">
            <Icon className="text-blue-600" size={30} />
            <p className="text-gray-500 mt-4">{name}</p>
            <h2 className="text-2xl font-bold mt-2">{value}</h2>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl mt-8">
        <h2 className="text-xl font-bold mb-5">Recent Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="p-3">Customer</th>
                <th className="p-3">Destination</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["John", "Dubai", "₹38,000", "Confirmed"],
                ["Sarah", "Paris", "₹45,000", "Pending"],
                ["David", "Bali", "₹32,000", "Confirmed"]
              ].map(row => (
                <tr key={row[0]} className="border-b">
                  {row.map(item => <td key={item} className="p-3">{item}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
