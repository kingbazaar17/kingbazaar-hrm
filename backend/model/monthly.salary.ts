import mongoose, { Schema } from "mongoose";

const monthlySalarySchema = new Schema(
  {
    employeeId: {
      type: String,
      ref: "Employee",
      required: true,
    },

    month: {
      type: String, // YYYY-MM
      required: true,
    },

    monthlySalary: {
      type: Number,
      required: true,
    },

    graceDaysAllowed: {
      type: Number,
      default: 3,
    },

    graceDaysUsed: {
      type: Number,
      default: 0,
    },

    graceDates: {
      type: [String],
      default: [],
    },

    totalLateDays: {
      type: Number,
      default: 0,
    },

    totalDeductionAmount: {
      type: Number,
      default: 0,
    },

    remainingSalary: {
      type: Number,
      required: true,
    },

    deductions: [
      {
        workDate: String,
        checkIn: Date,
        percentage: Number,
        amount: Number,
      },
    ],
  },
  { timestamps: true }
);

monthlySalarySchema.index(
  { employeeId: 1, month: 1 },
  { unique: true }
);

export const MonthlySalary =
  mongoose.models.MonthlySalary ||
  mongoose.model("MonthlySalary", monthlySalarySchema);