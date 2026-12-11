import mongoose, { Model, Schema } from "mongoose";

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
    dailySalary: {
      type: Number,
      required: true,
    },
    totalWorkingDays: {
      type: Number,
      required: true,
      default: 0,
    },  // days in month excluding sundays - totalLateDays
    graceDaysAllowed: {
      type: Number,
      default: 3,
    },
    daysWorked: {
      type: Number,
      default: 0,
      min: 0,
    },
    payableSalary: {
      type: Number,
      default: 0,
      min: 0,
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

export type MonthlySalaryType = mongoose.InferSchemaType<
  typeof monthlySalarySchema
>;

export const MonthlySalary: Model<MonthlySalaryType> =
  (mongoose.models.MonthlySalary as Model<MonthlySalaryType>) ||
  mongoose.model<MonthlySalaryType>("MonthlySalary", monthlySalarySchema);