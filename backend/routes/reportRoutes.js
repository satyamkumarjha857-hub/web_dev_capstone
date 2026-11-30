import { Router } from "express";
import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect);

router.get("/summary", async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month || now.getMonth() + 1);
    const year = Number(req.query.year || now.getFullYear());
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const userId = new mongoose.Types.ObjectId(req.userId);

    const totals = await Transaction.aggregate([
      { $match: { userId, date: { $gte: start, $lt: end } } },
      { $group: { _id: "$type", total: { $sum: "$amount" } } }
    ]);
    const categories = await Transaction.aggregate([
      { $match: { userId, type: "expense", date: { $gte: start, $lt: end } } },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
      { $sort: { total: -1 } }
    ]);
    const income = totals.find(x => x._id === "income")?.total || 0;
    const expense = totals.find(x => x._id === "expense")?.total || 0;
    res.json({ income, expense, balance: income - expense, categories });
  } catch (error) { next(error); }
});

router.get("/monthly", async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.userId);
    const year = Number(req.query.year || new Date().getFullYear());
    const start = new Date(year, 0, 1);
    const end = new Date(year + 1, 0, 1);
    const data = await Transaction.aggregate([
      { $match: { userId, date: { $gte: start, $lt: end } } },
      { $group: { _id: { month: { $month: "$date" }, type: "$type" }, total: { $sum: "$amount" } } },
      { $sort: { "_id.month": 1 } }
    ]);
    res.json(data);
  } catch (error) { next(error); }
});

export default router;
