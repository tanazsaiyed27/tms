
import { useState } from "react";

export default function ManageBookings() {
  const [bookings, setBookings] = useState([
    { id: "TG1001", user: "John", destination: "Dubai", status: "Confirmed" },
    { id: "TG1002", user: "Sarah", destination: "Paris", status: "Pending" },
    { id: "TG1003", user: "David", destination: "Bali", status: "Confirmed" }
  ]);

  function update(id) {
    setBookings(bookings.map(b =>
      b.id === id ? { ...b, status: b.status === "Confirmed" ? "Pending" : "Confirmed" } : b
    ));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-7">Manage Bookings</h1>
      <div className="bg-white rounded-xl p-5 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Booking ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Destination</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id} className="border-b">
                <td className="p-3">{b.id}</td>
                <td className="p-3">{b.user}</td>
                <td className="p-3">{b.destination}</td>
                <td className="p-3">{b.status}</td>
                <td className="p-3">
                  <button onClick={() => update(b.id)}
                    className="bg-blue-100 text-blue-600 px-3 py-2 rounded-lg">
                    Change Status
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
