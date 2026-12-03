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
    <div className="login-page">
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
          padding: 1.25rem;
          box-sizing: border-box;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .login-card {
          background-color: #ffffff;
          box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.1),
            0 8px 10px -6px rgba(15, 23, 42, 0.08);
          border: 1px solid #e2e8f0;
          border-radius: 1rem;
          padding: 2rem;
          width: 100%;
          max-width: 28rem;
          box-sizing: border-box;
        }

        .login-brand {
          font-size: 1.875rem;
          line-height: 2.25rem;
          font-weight: 700;
          text-align: center;
          color: #2563eb;
          margin: 0;
          letter-spacing: -0.02em;
        }

        .login-heading {
          font-size: 1.5rem;
          line-height: 2rem;
          font-weight: 700;
          color: #0f172a;
          margin: 2rem 0 0;
        }

        .login-subtitle {
          color: #64748b;
          margin: 0.5rem 0 0;
          font-size: 0.95rem;
        }

        .login-label {
          display: block;
          font-size: 0.925rem;
          font-weight: 600;
          color: #1e293b;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .login-label--password {
          margin-top: 1.25rem;
        }

        .login-input {
          width: 100%;
          border: 1px solid #cbd5e1;
          padding: 0.75rem 0.875rem;
          border-radius: 0.5rem;
          font-size: 1rem;
          color: #0f172a;
          background-color: #ffffff;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .login-input::placeholder {
          color: #94a3b8;
        }

        .login-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16);
        }

        .login-btn {
          width: 100%;
          background-color: #2563eb;
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 0.5rem;
          margin-top: 1.75rem;
          cursor: pointer;
          transition: background-color 0.15s ease, transform 0.05s ease;
        }

        .login-btn:hover {
          background-color: #1d4ed8;
        }

        .login-btn:active {
          background-color: #1e40af;
          transform: translateY(1px);
        }

        .login-footer {
          text-align: center;
          margin: 1.25rem 0 0;
          color: #475569;
          font-size: 0.925rem;
        }

        .login-link {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
        }

        .login-link:hover {
          text-decoration: underline;
        }

        .login-home-link {
          display: block;
          text-align: center;
          color: #64748b;
          text-decoration: none;
          margin-top: 1rem;
          font-size: 0.9rem;
        }

        .login-home-link:hover {
          color: #334155;
          text-decoration: underline;
        }
      `}</style>

      <form onSubmit={handleSubmit} className="login-card">
        <h1 className="login-brand">TravelGo</h1>
        <h2 className="login-heading">Welcome Back!</h2>
        <p className="login-subtitle">Login to manage your trips.</p>

        <label htmlFor="login-email" className="login-label">
          Email Address
        </label>
        <input
          id="login-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
          placeholder="you@example.com"
        />

        <label
          htmlFor="login-password"
          className="login-label login-label--password"
        >
          Password
        </label>
        <input
          id="login-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          placeholder="Enter password"
        />

        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="login-footer">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="login-link">
            Register
          </Link>
        </p>

        <Link to="/" className="login-home-link">
          Back to Home
        </Link>
      </form>
    </div>
  );
}
