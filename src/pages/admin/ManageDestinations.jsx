
import { useState } from "react";
import { toast } from "react-toastify";

export default function ManageDestinations() {
  const [places, setPlaces] = useState(["Paris", "Dubai", "Bali"]);
  const [name, setName] = useState("");

  function add(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setPlaces([...places, name.trim()]);
    setName("");
    toast.success("Destination added to demo list");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-7">Manage Destinations</h1>
      <form onSubmit={add} className="flex flex-col sm:flex-row gap-3 mb-7">
        <input value={name} onChange={e => setName(e.target.value)}
          placeholder="Enter destination"
          className="border rounded-lg p-3 flex-1" />
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Add Destination
        </button>
      </form>

      <div className="bg-white rounded-xl p-5">
        {places.map((place, index) => (
          <div key={`${place}-${index}`}
            className="flex justify-between items-center border-b py-4">
            <span>{place}</span>
            <button onClick={() => {
              setPlaces(places.filter((_, i) => i !== index));
              toast.success("Destination removed");
            }} className="text-red-600">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
