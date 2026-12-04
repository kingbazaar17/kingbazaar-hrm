import mongoose, { Schema, Model } from "mongoose";

interface EmployeeType {
  employeeId: string;
  employeeSalary: number;
  status: "active" | "pending" | "suspended";
}

const EmployeeSchema = new Schema<EmployeeType>(
  {
    employeeId: {
      type: String,
      trim: true,
      uppercase: true,
    },
    employeeSalary: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "pending", "suspended"],
      default: "active",
    },
  },
  {
    collection: "employees",
    strict: false,
  }
);

const EmployeeModel: Model<EmployeeType> =
  mongoose.models.employees ||
  mongoose.model<EmployeeType>(
    "employees",
    EmployeeSchema,
    "employees"
  );

export default EmployeeModel;