import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useToast } from "../context/ToastContext";

export default function Auth() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [email, setEmail] = useState("admin@stockpilot.dev");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("stockpilot_token", res.data.token);
      localStorage.setItem("stockpilot_user", JSON.stringify(res.data.user));

      showToast("Login successful");
      navigate("/");
    } catch (err) {
      const message = err.response?.data?.message || "Login failed. Check backend and credentials.";
      setError(message);
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#064e3b88,transparent_35%),#020617] p-4">
      <div className="glass w-full max-w-md rounded-[2rem] p-8">
        <h1 className="text-3xl font-black text-white">
          Welcome to Stock<span className="text-emerald-400">Pilot</span>
        </h1>

        <p className="mt-2 text-slate-400">Sign in to manage your portfolio.</p>

        {error && (
          <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <input
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-emerald-400/50"
            placeholder="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-emerald-400/50"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            disabled={loading}
            className="w-full rounded-2xl bg-emerald-400 py-3 font-bold text-slate-950 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Demo: admin@stockpilot.dev / admin123
        </p>
      </div>
    </div>
  );
}
