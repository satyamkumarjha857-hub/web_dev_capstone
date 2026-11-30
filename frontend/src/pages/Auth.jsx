
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { WalletCards, TrendingUp, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (k, v) =>
    setForm((old) => ({ ...old, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({
          email: form.email,
          password: form.password,
        });
      }

      navigate(location.state?.from || "/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">

      {/* Left Branding Section */}
      <div className="auth-art">

        <div className="brand light-brand">
          <span className="brand-mark">₹</span>
          <span>
            Expense<span className="brand-light">Mate</span>
          </span>
        </div>

        <div className="auth-art-copy">
          <span className="eyebrow">A BETTER MONEY HABIT</span>

          <h1>
            Feel good about
            <br />
            where it goes.
          </h1>

          <p>
            A calm, clear space to understand your spending,
            build better habits, and make room for what matters.
          </p>

          <div className="auth-feature">
            <span>
              <TrendingUp size={18} />
            </span>
            <div>
              <b>See the bigger picture</b>
              <small>All your money movements, in one view.</small>
            </div>
          </div>

          <div className="auth-feature">
            <span>
              <ShieldCheck size={18} />
            </span>
            <div>
              <b>Your finances stay yours</b>
              <small>Personal data, protected by your account.</small>
            </div>
          </div>
        </div>

        <div className="auth-art-foot">
          Spend with intention. Save with purpose.
        </div>
      </div>

      {/* Right Login / Signup Section */}
      <div className="auth-form-side">

        <form className="auth-form" onSubmit={submit}>

          <div className="auth-mobile-brand">
            <WalletCards />
            ExpenseMate
          </div>

          <span className="eyebrow">
            {isRegister ? "GET STARTED" : "WELCOME BACK"}
          </span>

          <h2>
            {isRegister
              ? "Create your account"
              : "Sign in to ExpenseMate"}
          </h2>

          <p className="muted">
            {isRegister
              ? "Start building a clearer picture of your money."
              : "Your financial overview is just a sign-in away."}
          </p>

          {isRegister && (
            <label>
              Full name
              <input
                value={form.name}
                onChange={(e) => change("name", e.target.value)}
                placeholder="Your name"
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={form.email}
              onChange={(e) => change("email", e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              minLength="8"
              value={form.password}
              onChange={(e) => change("password", e.target.value)}
              placeholder="At least 8 characters"
              required
            />
          </label>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <button
            className="primary-button full"
            disabled={busy}
          >
            {busy
              ? "Please wait..."
              : isRegister
              ? "Create account"
              : "Sign in"}
          </button>

          <p className="auth-switch">
            {isRegister
              ? "Already have an account?"
              : "New to ExpenseMate?"}

            {" "}

            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}
