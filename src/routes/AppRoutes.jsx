
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Destinations from "../pages/Destinations";
import Hotels from "../pages/Hotels";
import Flights from "../pages/Flights";
import MyTrips from "../pages/MyTrips";
import Bookings from "../pages/Bookings";
import Profile from "../pages/Profile";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageBookings from "../pages/admin/ManageBookings";
import ManageDestinations from "../pages/admin/ManageDestinations";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Sidebar from "../components/Sidebar";

import { Routes, Route } from "react-router-dom";

function ProtectedRoute({ admin = false }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (admin && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

function AdminLayout() {
  return (
    <div className="min-h-screen md:flex">
      <Sidebar admin />
      <main className="flex-1 min-w-0 p-5 md:p-8 bg-slate-50">
        <Outlet />
      </main>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/flights" element={<Flights />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trips" element={<MyTrips />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute admin />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/bookings" element={<ManageBookings />} />
          <Route path="/admin/destinations" element={<ManageDestinations />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
