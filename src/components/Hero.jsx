
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section
      className="min-h-[570px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(5,20,45,.55),rgba(5,20,45,.55)),url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800)"
      }}
    >
      <div className="container text-white">
        <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
          DISCOVER THE WORLD
        </span>
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl mt-7 leading-tight">
          Explore Beautiful Places Around The World
        </h1>
        <p className="text-lg text-gray-200 mt-5 mb-8">
          Plan your perfect journey with TravelGo.
        </p>
        <div className="max-w-3xl">
          <SearchBar />
        </div>
      </div>
    </section>
  );
}
