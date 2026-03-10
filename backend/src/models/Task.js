import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, trim: true, required: true, maxlength: 140 },
    description: { type: String, trim: true, default: "", maxlength: 2000 },
    completed: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

export const Task = mongoose.model("Task", taskSchema);

