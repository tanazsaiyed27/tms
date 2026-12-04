
import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import DestinationCard from "../components/DestinationCard";

const places = [
  { name: "Paris", country: "France", rating: 4.9, price: "₹45,000",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800" },
  { name: "Bali", country: "Indonesia", rating: 4.8, price: "₹32,000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800" },
  { name: "Dubai", country: "UAE", rating: 4.7, price: "₹38,000",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800" },
  { name: "London", country: "UK", rating: 4.8, price: "₹52,000",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800" },
  { name: "Maldives", country: "Maldives", rating: 4.9, price: "₹55,000",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800" },
  { name: "Switzerland", country: "Switzerland", rating: 4.9, price: "₹65,000",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800" },
  { name: "Europe", country: "Europe", rating: 4.9, price: "₹75,000",
    image: "https://i.natgeofe.com/n/075e4f53-f271-4f7a-855a-5eccdba43587/01_Europe_16x9.jpg?w=1200" },
  { name: "Edinburgh", country: "UK", rating: 4.9, price: "₹95,000",
    image: "https://www.myirelandtour.com/images/ap/britain/scotland/edinburgh/edinburgh-city/edinburgh-city-001,hero/edinburgh-city-001,ar_1.0,w_720,h_720,.jpg" },
  { name: "New York", country: "USA", rating: 4.9, price: "₹99,000",
    image: "https://images.unsplash.com/photo-1541336032412-2048a678540d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
];

export default function Destinations() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");

  const filtered = places.filter(p =>
    `${p.name} ${p.country}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Explore Destinations</h1>
      <p className="text-gray-500 mt-2">Find your next adventure.</p>

      <input value={search} onChange={e => setSearch(e.target.value)}
        placeholder="Search destinations..."
        className="border p-3 rounded-lg w-full md:w-96 mt-7 mb-8" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map(p => <DestinationCard key={p.name} destination={p} />)}
      </div>

      {filtered.length === 0 && <p>No destinations found.</p>}
    </div>
  );
}
