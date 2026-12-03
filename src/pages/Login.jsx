
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (login(email, password)) {
      toast.success("Login successful!");
      navigate(email.startsWith("admin") ? "/admin" : "/dashboard");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-5">
      <form onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600">TravelGo</h1>
        <h2 className="text-2xl font-bold mt-8">Welcome Back!</h2>
        <p className="text-gray-500 mt-2">Login to manage your trips.</p>

        <label className="block mt-6 mb-2">Email Address</label>
        <input type="email" required value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg" placeholder="you@example.com" />

        <label className="block mt-5 mb-2">Password</label>
        <input type="password" required value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg" placeholder="Enter password" />

        <button className="w-full bg-blue-600 text-white p-3 rounded-lg mt-7 hover:bg-blue-700">
          Login
        </button>

        <p className="text-center mt-5 text-gray-600">
          Don't have an account? <Link to="/register" className="text-blue-600">Register</Link>
        </p>
        <Link to="/" className="block text-center text-gray-500 mt-4">Back to Home</Link>
      </form>
    </div>
  );
}
