
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-16 py-12">
      <div className="container grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-blue-400">TravelGo</h2>
          <p className="text-gray-400 mt-3">
            Explore the world and make unforgettable memories.
          </p>
        </div>
        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <div className="flex flex-col gap-2 text-gray-400">
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/flights">Flights</Link>
            <Link to="/hotels">Hotels</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4">Contact Us</h3>
          <p className="text-gray-400">Email: support@travelgo.com</p>
          <p className="text-gray-400 mt-2">Phone: +91 9876543210</p>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-10 border-t border-gray-800 pt-5">
        © 2026 TravelGo. All rights reserved.
      </div>
    </footer>
  );
}
