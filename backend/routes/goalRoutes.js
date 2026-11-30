import { Router } from "express";
import SavingsGoal from "../models/SavingsGoal.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect);

router.get("/", async (req, res, next) => {
  try { res.json(await SavingsGoal.find({ userId: req.userId }).sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const goal = await SavingsGoal.create({ ...req.body, userId: req.userId });
    res.status(201).json(goal);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId }, req.body, { new: true, runValidators: true }
    );
    if (!goal) return res.status(404).json({ message: "Goal not found." });
    res.json(goal);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!goal) return res.status(404).json({ message: "Goal not found." });
    res.json({ message: "Goal deleted." });
  } catch (error) { next(error); }
});

export default router;
