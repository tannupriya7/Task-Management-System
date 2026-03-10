import { z } from "zod";
import { Task } from "../models/Task.js";

const createSchema = z.object({
  title: z.string().trim().min(1).max(140),
  description: z.string().trim().max(2000).optional()
});

const updateSchema = z.object({
  title: z.string().trim().min(1).max(140).optional(),
  description: z.string().trim().max(2000).optional(),
  completed: z.boolean().optional()
});

export async function listTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.completed === "true") filter.completed = true;
    if (req.query.completed === "false") filter.completed = false;
    const tasks = await Task.find({ user: req.user._id, ...filter }).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (e) {
    next(e);
  }
}

export async function createTask(req, res, next) {
  try {
    const { title, description } = createSchema.parse(req.body);
    const task = await Task.create({
      user: req.user._id,
      title,
      description: description ?? ""
    });
    res.status(201).json({ task });
  } catch (e) {
    if (e?.name === "ZodError") {
      res.status(400);
      return res.json({ message: "Invalid input", issues: e.issues });
    }
    next(e);
  }
}

export async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const patch = updateSchema.parse(req.body);
    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { $set: patch },
      { new: true }
    );
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.json({ task });
  } catch (e) {
    if (e?.name === "ZodError") {
      res.status(400);
      return res.json({ message: "Invalid input", issues: e.issues });
    }
    next(e);
  }
}

export async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}

