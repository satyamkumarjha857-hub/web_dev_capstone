import { Router } from "express";
import Budget from "../models/Budget.js";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect);

router.get("/", async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month || now.getMonth() + 1);
    const year = Number(req.query.year || now.getFullYear());
    const budgets = await Budget.find({ userId: req.userId, month, year }).sort({ category: 1 });
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const totals = await Transaction.aggregate([
      { $match: { userId: (await import("mongoose")).default.Types.ObjectId.createFromHexString(req.userId), type: "expense", date: { $gte: start, $lt: end } } },
      { $group: { _id: "$category", spent: { $sum: "$amount" } } }
    ]);
    const spentMap = Object.fromEntries(totals.map(x => [x._id, x.spent]));
    res.json(budgets.map(b => ({ ...b.toObject(), spent: spentMap[b.category] || 0 })));
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { category, monthlyLimit, month, year } = req.body;
    const budget = await Budget.findOneAndUpdate(
      { userId: req.userId, category, month, year },
      { $set: { monthlyLimit } },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(201).json(budget);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await Budget.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) return res.status(404).json({ message: "Budget not found." });
    res.json({ message: "Budget deleted." });
  } catch (error) { next(error); }
});

export default router;
