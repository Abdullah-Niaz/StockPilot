import {
  BarChart3,
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  Star,
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/stocks", label: "All Stocks", icon: BarChart3 },
  { to: "/portfolio", label: "Portfolio", icon: BriefcaseBusiness },
  { to: "/watchlist", label: "Watchlist", icon: Star },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#064e3b55,transparent_35%),radial-gradient(circle_at_top_right,#1e3a8a55,transparent_32%),#020617]">
      <aside className="fixed left-0 top-0 hidden h-full w-72 border-r border-white/10 bg-slate-950/70 p-6 backdrop-blur-xl lg:block">
        <div className="mb-10">
          <h1 className="text-2xl font-black text-white">
            Stock<span className="text-emerald-400">Pilot</span>
          </h1>
          <p className="text-sm text-slate-400">Portfolio command center</p>
        </div>

        <nav className="space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="absolute bottom-6 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="lg:pl-72">
        <div className="mx-auto max-w-7xl p-5 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
