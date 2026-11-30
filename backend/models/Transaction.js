import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  type: { type: String, enum: ["income", "expense"], required: true },
  category: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0.01 },
  description: { type: String, trim: true, maxlength: 300, default: "" },
  date: { type: Date, required: true, default: Date.now }
}, { timestamps: true });

transactionSchema.index({ userId: 1, date: -1 });
export default mongoose.model("Transaction", transactionSchema);
