
import mongoose, { Schema, Document } from "mongoose";

export interface ITicket extends Document {
  title: string;
  description: string;
  createdBy: mongoose.Types.ObjectId;
  assignedTo?: mongoose.Types.ObjectId;
  status: "open" | "in_progress" | "resolved" | "closed" | "pending_reply";
  priority: "low" | "medium" | "high";
}

const TicketSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["open","in_progress","resolved","closed", "pending_reply"], default: "open" },
    priority: { type: String, enum: ["low","medium","high"], default: "medium" },
  },
  { timestamps: true }
);

export default mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", TicketSchema);
