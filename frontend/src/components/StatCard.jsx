import { ArrowDownRight, ArrowUpRight, Wallet, TrendingUp, CreditCard, PiggyBank } from "lucide-react";
const icons = { income: TrendingUp, expense: CreditCard, balance: Wallet, budget: PiggyBank };
export default function StatCard({ label, value, kind, note, positive }) {
  const Icon = icons[kind] || Wallet;
  return <div className={`stat-card ${kind}`}><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={18}/></span></div><div className="stat-value">{value}</div><div className="stat-note">{positive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}<span>{note}</span></div></div>;
}
