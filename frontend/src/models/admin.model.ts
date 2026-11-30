import mongoose, { Model, Schema } from "mongoose";
import type { AdminSchemaType } from "../../types/AdminType";
const AdminSchema = new Schema<AdminSchemaType>(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    username: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ["admin", "semi_admin"],
      required: true,
      immutable: true,
    },
    status: {
      type: String,
      enum: ["active", "pending", "suspended"],
      default: "active",
      required: true,
    },
    presence: {
      type: String,
      enum: ["online", "offline"],
      default: "offline",
      required: true,
    },
  },
  { timestamps: true },
);

const Admin: Model<AdminSchemaType> =
  (mongoose.models.admins as Model<AdminSchemaType>) ||
  mongoose.model<AdminSchemaType>("admins", AdminSchema);

export default Admin;