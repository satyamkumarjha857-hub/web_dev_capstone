import { useState } from "react";
import { X } from "lucide-react";

const categories = ["Food", "Shopping", "Travel", "Education", "Entertainment", "Health", "Salary", "Freelance", "Other"];
export default function TransactionModal({ onClose, onSave, initial }) {
  const [form, setForm] = useState(initial || { title: "", type: "expense", category: "Food", amount: "", date: new Date().toISOString().slice(0,10), description: "" });
  const [error, setError] = useState("");
  const update = (key, value) => setForm(old => ({ ...old, [key]: value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) return setError("Enter a title and an amount greater than zero.");
    try { await onSave({ ...form, amount: Number(form.amount) }); onClose(); }
    catch (err) { setError(err.response?.data?.message || "Could not save transaction."); }
  };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><form className="modal" onSubmit={submit}>
    <div className="modal-head"><div><span className="eyebrow">TRANSACTION</span><h2>{initial ? "Edit transaction" : "Add a transaction"}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={18}/></button></div>
    <div className="type-switch"><button type="button" className={form.type === "expense" ? "selected expense-choice" : ""} onClick={() => update("type","expense")}>Expense</button><button type="button" className={form.type === "income" ? "selected income-choice" : ""} onClick={() => update("type","income")}>Income</button></div>
    <label>Title<input value={form.title} onChange={e=>update("title",e.target.value)} placeholder="e.g. Groceries" required /></label>
    <div className="form-grid"><label>Amount (₹)<input type="number" min="0.01" step="0.01" value={form.amount} onChange={e=>update("amount",e.target.value)} placeholder="0.00" required /></label><label>Category<select value={form.category} onChange={e=>update("category",e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label></div>
    <label>Date<input type="date" value={form.date?.slice(0,10)} onChange={e=>update("date",e.target.value)} required /></label>
    <label>Note <textarea value={form.description} onChange={e=>update("description",e.target.value)} placeholder="Add a little context (optional)" rows="2"/></label>
    {error && <p className="form-error">{error}</p>}<button className="primary-button full" type="submit">{initial ? "Save changes" : "Save transaction"}</button>
  </form></div>;
}
