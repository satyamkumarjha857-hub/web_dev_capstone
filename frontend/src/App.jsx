import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";
import Reports from "./pages/Reports";
import Goals from "./pages/Goals";
import Auth from "./pages/Auth";
import { useAuth } from "./context/AuthContext";

function Protected({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="loading-screen"><div className="loading-mark">₹</div><span>Getting your finances ready...</span></div>;
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading ExpenseMate...</div>;
  return user ? <Navigate to="/" replace /> : children;
}
export default function App() {
  return <Routes>
    <Route path="/login" element={<PublicOnly><Auth mode="login"/></PublicOnly>}/>
    <Route path="/register" element={<PublicOnly><Auth mode="register"/></PublicOnly>}/>
    <Route path="/" element={<Protected><Layout/></Protected>}>
      <Route index element={<Dashboard/>}/>
      <Route path="transactions" element={<Transactions/>}/>
      <Route path="budgets" element={<Budgets/>}/>
      <Route path="reports" element={<Reports/>}/>
      <Route path="goals" element={<Goals/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
