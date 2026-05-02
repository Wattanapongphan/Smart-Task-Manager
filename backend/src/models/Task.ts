import mongoose, { Schema, Document } from "mongoose";

export interface ITask extends Document {
  title: string;
  description?: string;
  status: "todo" | "doing" | "done";
  userId: string;
}

const TaskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ["todo", "doing", "done"],
      default: "todo",
    },
    userId: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model<ITask>("Task", TaskSchema);
