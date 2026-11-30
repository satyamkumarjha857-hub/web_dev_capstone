
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  WalletCards,
  ChartNoAxesCombined,
  Target,
  LogOut,
  CircleHelp,
  Bell,
  Moon,
  Sun,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

const links = [
  ["/", "Overview", LayoutDashboard],
  ["/transactions", "Transactions", ArrowLeftRight],
  ["/budgets", "Budgets", WalletCards],
  ["/reports", "Analytics", ChartNoAxesCombined],
  ["/goals", "Savings goals", Target],
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Dark / Light Mode
  const [theme, setTheme] = useState(
    () => localStorage.getItem("expensemate-theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("expensemate-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app-shell ${theme === "dark" ? "theme-dark" : "theme-light"}`}>
      <aside className="sidebar">

        {/* Brand Logo */}
        <div className="brand">
          <span className="brand-mark">₹</span>
          <span>
            Expense<span className="brand-light">Mate</span>
          </span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        {/* Navigation */}
        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Bottom */}
        <div className="sidebar-bottom">

          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={17} />
            </div>
            <b>Need a hand?</b>
            <p>
              Keep your finances on track, one day at a time.
            </p>
          </div>

          <button
            className="profile-row"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            <div className="avatar">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>

            <div className="profile-copy">
              <b>{user?.name || "Your account"}</b>
              <span>{user?.email || "Signed in"}</span>
            </div>

            <LogOut size={16} className="logout-icon" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-area">

        <header className="topbar">
          <div>
            <span className="topbar-kicker">PERSONAL FINANCE</span>
            <span className="topbar-title">
              Your money, in focus.
            </span>
          </div>

          <div className="topbar-actions">
            <span className="today-label">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </span>

            {/* Dark Mode Toggle */}
            <button
              className="icon-button theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle Dark Mode"
              title={theme === "light" ? "Enable Dark Mode" : "Enable Light Mode"}
            >
              {theme === "light" ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>

            <button
              className="icon-button"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>

            <div className="avatar small">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>

        <footer className="footer">
          Made for a clearer picture of your money
          <span>•</span>
          ExpenseMate
        </footer>

      </main>
    </div>
  );
}
