
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";

const destinations = [
  {
    name: "Paris", country: "France", rating: 4.9,
    price: "₹45,000",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
  },
  {
    name: "Bali", country: "Indonesia", rating: 4.8,
    price: "₹32,000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"
  },
  {
    name: "Dubai", country: "UAE", rating: 4.7,
    price: "₹38,000",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
  }
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="container py-16">
        <div className="text-center mb-10">
          <p className="text-blue-600 font-semibold">TOP DESTINATIONS</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Popular Places To Visit
          </h2>
          <p className="text-gray-500 mt-3">
            Discover amazing destinations around the world.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {destinations.map(item => (
            <DestinationCard key={item.name} destination={item} />
          ))}
        </div>
      </section>

      <section className="bg-blue-600 py-16 text-white text-center">
        <div className="container">
          <h2 className="text-3xl font-bold">
            Ready For Your Next Adventure?
          </h2>
          <p className="mt-3 text-blue-100">
            Start planning your dream vacation today.
          </p>
        </div>
      </section>
    </>
  );
}
