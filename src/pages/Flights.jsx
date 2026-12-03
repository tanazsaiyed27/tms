
import { useState } from "react";
import { Plane } from "lucide-react";
import { toast } from "react-toastify";

export default function Flights() {
  const [flight, setFlight] = useState({
    from: "Ahmedabad", to: "Mumbai", date: ""
  });

  function search(e) {
    e.preventDefault();
    toast.success(`Searching flights from ${flight.from} to ${flight.to}`);
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Search Flights</h1>
      <p className="text-gray-500 mt-2">Find your perfect flight.</p>

      <form onSubmit={search} className="bg-white shadow rounded-2xl p-7 mt-8 grid md:grid-cols-4 gap-5">
        {["from", "to"].map(field => (
          <div key={field}>
            <label className="block mb-2 capitalize">{field}</label>
            <input required className="w-full border rounded-lg p-3"
              value={flight[field]}
              onChange={e => setFlight({ ...flight, [field]: e.target.value })} />
          </div>
        ))}

        <div>
          <label className="block mb-2">Departure Date</label>
          <input required type="date" min={new Date().toISOString().split("T")[0]}
            className="w-full border rounded-lg p-3"
            value={flight.date}
            onChange={e => setFlight({ ...flight, date: e.target.value })} />
        </div>

        <button className="bg-blue-600 text-white rounded-lg p-3 self-end flex justify-center gap-2">
          <Plane size={20} /> Search Flights
        </button>
      </form>

      <div className="mt-10 bg-white p-8 rounded-xl text-center">
        <Plane size={40} className="mx-auto text-blue-600" />
        <p className="mt-4 text-gray-500">
          Enter your journey details to search for flights.
        </p>
      </div>
    </div>
  );
}
