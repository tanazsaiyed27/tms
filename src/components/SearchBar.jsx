
import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  function search() {
    navigate(`/destinations?q=${encodeURIComponent(destination)}`);
  }

  return (
    <div className="bg-white rounded-xl shadow-xl p-4 flex flex-col md:flex-row gap-3">
      <input
        value={destination}
        onChange={e => setDestination(e.target.value)}
        placeholder="Where do you want to go?"
        className="flex-1 p-3 outline-none border rounded-lg"
      />
      <button onClick={search}
        className="bg-blue-600 text-white px-8 py-3 rounded-lg flex justify-center items-center gap-2">
        <Search size={18} /> Search
      </button>
    </div>
  );
}
