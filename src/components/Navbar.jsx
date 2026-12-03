
import { Link, NavLink } from "react-router-dom";
import { Plane, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Destinations", "/destinations"],
    ["Flights", "/flights"],
    ["Hotels", "/hotels"],
    ["My Trips", "/trips"],
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container flex justify-between items-center py-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          <Plane size={28} /> TravelGo
        </Link>

        <div className="hidden md:flex gap-7 items-center">
          {links.map(([name, path]) => (
            <NavLink key={path} to={path}
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"
              }>
              {name}
            </NavLink>
          ))}
          <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Login
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 p-5 border-t">
          {links.map(([name, path]) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}>{name}</Link>
          ))}
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
        </div>
      )}
    </nav>
  );
}
