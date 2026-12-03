
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, MapPin, Plane, Hotel,
  CalendarCheck, User, Settings, Users
} from "lucide-react";

export default function Sidebar({ admin = false }) {
  const userLinks = [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["Destinations", "/destinations", MapPin],
    ["Flights", "/flights", Plane],
    ["Hotels", "/hotels", Hotel],
    ["My Trips", "/trips", CalendarCheck],
    ["Bookings", "/bookings", CalendarCheck],
    ["Profile", "/profile", User]
  ];

  const adminLinks = [
    ["Admin Dashboard", "/admin", LayoutDashboard],
    ["Manage Users", "/admin/users", Users],
    ["Manage Bookings", "/admin/bookings", CalendarCheck],
    ["Destinations", "/admin/destinations", MapPin]
  ];

  return (
    <aside className="bg-slate-950 text-white w-full md:w-64 p-5 md:min-h-screen">
      <h2 className="text-xl font-bold text-blue-400 mb-8">TravelGo</h2>
      <nav className="flex flex-col gap-2">
        {(admin ? adminLinks : userLinks).map(([name, path, Icon]) => (
          <NavLink key={path} to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg ${
                isActive ? "bg-blue-600" : "hover:bg-slate-800"
              }`
            }>
            <Icon size={19} /> {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
