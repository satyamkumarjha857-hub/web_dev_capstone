import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowUpRight, ArrowDownRight, ArrowRight, Coffee, ShoppingBag, Car, Wallet, Sparkles } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import api from "../services/api";
import StatCard from "../components/StatCard";
import TransactionModal from "../components/TransactionModal";

const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n || 0);
const colors = ["#7775e8","#43b99a","#f1ad62","#e58c9a","#68a7d8","#a28acb"];
const icons = { Food: Coffee, Shopping: ShoppingBag, Travel: Car };
export default function Dashboard() {
  const [summary,setSummary] = useState({income:0,expense:0,balance:0,categories:[]});
  const [transactions,setTransactions] = useState([]);
  const [monthly,setMonthly] = useState([]);
  const [budgets,setBudgets] = useState([]);
  const [showModal,setShowModal] = useState(false);
  const [error,setError] = useState("");
  const refresh = async () => {
    try {
      const [s,t,m,b] = await Promise.all([api.get("/reports/summary"),api.get("/transactions"),api.get("/reports/monthly"),api.get("/budgets")]);
      setSummary(s.data); setTransactions(t.data); setMonthly(m.data); setBudgets(b.data); setError("");
    } catch { setError("Could not load your data. Check that the backend and MongoDB Atlas are running."); }
  };
  useEffect(()=>{refresh()},[]);
  const recent = transactions.slice(0,5);
  const monthData = useMemo(()=>Array.from({length:6},(_,i)=>{
    const d = new Date(); d.setMonth(d.getMonth()-5+i);
    const month = d.getMonth()+1;
    const rows = monthly.filter(x=>x._id.month===month);
    return {month:d.toLocaleDateString("en-IN",{month:"short"}),Income:rows.find(x=>x._id.type==="income")?.total||0,Expenses:rows.find(x=>x._id.type==="expense")?.total||0};
  }),[monthly]);
  const save = async data => { await api.post("/transactions",data); await refresh(); };
  return <div className="page-stack">
    <div className="welcome-row"><div><span className="eyebrow">YOUR OVERVIEW</span><h1>Good to see you <span className="wave">✦</span></h1><p className="muted">Here’s what’s happening with your money this month.</p></div><button className="primary-button" onClick={()=>setShowModal(true)}><Plus size={17}/> Add transaction</button></div>
    {error && <div className="notice">{error}</div>}
    <div className="stats-grid"><StatCard label="Total income" value={money(summary.income)} kind="income" note="Money received this month" positive/><StatCard label="Total expenses" value={money(summary.expense)} kind="expense" note="Money spent this month"/><StatCard label="Available balance" value={money(summary.balance)} kind="balance" note="Income minus expenses" positive={summary.balance>=0}/><StatCard label="Active budgets" value={budgets.length} kind="budget" note="Categories you're keeping an eye on"/></div>
    <div className="dashboard-grid">
      <section className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">CASH FLOW</span><h2>Income vs expenses</h2></div><span className="subtle-pill">Last 6 months</span></div><div className="chart-wrap">{monthly.length ? <ResponsiveContainer width="100%" height="100%"><BarChart data={monthData} barGap={8}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"#9299a8",fontSize:12}}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#9299a8",fontSize:11}} tickFormatter={v=>`₹${v>=1000?`${v/1000}k`:v}`}/><Tooltip formatter={v=>money(v)} contentStyle={{borderRadius:12,border:"1px solid #edf0f5"}}/><Bar dataKey="Income" fill="#46b99b" radius={[5,5,0,0]}/><Bar dataKey="Expenses" fill="#817de6" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer> : <div className="empty-chart"><Sparkles size={22}/><b>Your money story starts here</b><span>Add a few transactions to see your cash flow.</span></div>}</div><div className="chart-legend"><span><i className="legend-dot income-dot"/> Income</span><span><i className="legend-dot expense-dot"/> Expenses</span></div></section>
      <section className="panel category-panel"><div className="panel-heading"><div><span className="eyebrow">SPENDING BREAKDOWN</span><h2>By category</h2></div></div>{summary.categories.length ? <><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={summary.categories} dataKey="total" nameKey="_id" innerRadius={62} outerRadius={88} paddingAngle={4}>{summary.categories.map((x,i)=><Cell key={x._id} fill={colors[i%colors.length]}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer><div className="donut-center"><b>{money(summary.expense)}</b><span>Total spent</span></div></div><div className="category-legend">{summary.categories.slice(0,5).map((x,i)=><div key={x._id}><span><i style={{background:colors[i%colors.length]}}/>{x._id}</span><b>{money(x.total)}</b></div>)}</div></> : <div className="empty-chart small-empty">Your category chart will appear after you add expenses.</div>}</section>
    </div>
    <section className="panel transactions-panel"><div className="panel-heading"><div><span className="eyebrow">THE LATEST</span><h2>Recent transactions</h2></div><Link className="text-link" to="/transactions">View all <ArrowRight size={15}/></Link></div>{recent.length ? <div className="table-scroll"><table><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th></tr></thead><tbody>{recent.map(t=>{const Icon=icons[t.category]||Wallet;return <tr key={t._id}><td><div className="transaction-name"><span className={`transaction-icon ${t.type}`}><Icon size={17}/></span><b>{t.title}</b></div></td><td><span className="category-tag">{t.category}</span></td><td>{new Date(t.date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</td><td className={t.type==="income"?"amount-income":"amount-expense"}>{t.type==="income"?"+":"−"}{money(t.amount)}</td></tr>})}</tbody></table></div>:<div className="empty-table"><div className="empty-icon"><Wallet size={22}/></div><b>No transactions yet</b><span>Add your first income or expense to bring your dashboard to life.</span><button className="secondary-button" onClick={()=>setShowModal(true)}><Plus size={15}/> Add your first transaction</button></div>}</section>
    {showModal && <TransactionModal onClose={()=>setShowModal(false)} onSave={save}/>}
  </div>;
}
