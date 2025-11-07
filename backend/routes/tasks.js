const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const {authMiddleware}=require("../middlewares/auth")
const { createTaskSchema, updateTaskSchema } = require("../validators/taskValidators");

router.use(authMiddleware);

router.post("/", async (req, res, next) => {
  try {
    const { error, value } = createTaskSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const task = new Task({ ...value, owner: req.user._id });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});


router.get("/", async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role !== "admin") filter.owner = req.user._id;
    const tasks = await Task.find(filter).populate("owner", "name email role").sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});


router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("owner", "name email role");
    if (!task) return res.status(404).json({ error: "Task not found" });
    if (req.user.role !== "admin" && task.owner._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }
    res.json(task);
  } catch (err) { next(err); }
});


router.patch("/:id", async (req, res, next) => {
  try {
    const { error, value } = updateTaskSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    if (req.user.role !== "admin" && task.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }

    Object.assign(task, value);
    await task.save();
    res.json(task);
  } catch (err) { next(err); }
});


router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    if (req.user.role !== "admin" && task.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }
    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (err) { next(err); }
});

module.exports = router;
