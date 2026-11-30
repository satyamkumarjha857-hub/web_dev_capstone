import mongoose from "mongoose";

const savingsGoalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  targetAmount: { type: Number, required: true, min: 1 },
  currentAmount: { type: Number, default: 0, min: 0 },
  deadline: { type: Date },
  status: { type: String, enum: ["active", "completed"], default: "active" }
}, { timestamps: true });

export default mongoose.model("SavingsGoal", savingsGoalSchema);
