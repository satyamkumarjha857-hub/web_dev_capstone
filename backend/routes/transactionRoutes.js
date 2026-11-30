import { Router } from "express";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect);

router.get("/", async (req, res, next) => {
  try {
    const { type, category, search, month, year } = req.query;
    const filter = { userId: req.userId };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };
    if (month && year) {
      const start = new Date(Number(year), Number(month) - 1, 1);
      const end = new Date(Number(year), Number(month), 1);
      filter.date = { $gte: start, $lt: end };
    }
    const items = await Transaction.find(filter).sort({ date: -1 });
    res.json(items);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, type, category, amount, description, date } = req.body;
    const item = await Transaction.create({
      userId: req.userId, title, type, category, amount, description, date: date || new Date()
    });
    res.status(201).json(item);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const item = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: "Transaction not found." });
    res.json(item);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const item = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: "Transaction not found." });
    res.json({ message: "Transaction deleted." });
  } catch (error) { next(error); }
});

export default router;
