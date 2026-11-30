
import mongoose, { Schema } from "mongoose";
const attendanceSchema = new Schema(
  {
    employeeId: {
      type: String,
      ref: "Employee",
      required: true,
    },

    workDate: {
      type: String,
      required: true,
    },

    attendanceImage: [
      {
        url: {
          type: String,
          required: true,
        },
        fileId: {
          type: String,
          required: true,
        },
        capturedAt: {
          type: Date,
          required: true,
        },
        expiresAt: {
          type: Date,
          required: true,
        },
      },
    ],

    checkIn: Date,
    checkOut: Date,
    workingHours: {
      workedMinutes: {
        type: Number,
        default: 0,
      },
      overtimeMinutes: {
        type: Number,
        default: 0,
      },
    },

    status: {
      type: String,
      enum: ["present", "absent", "half-day", "leave"],
      default: "present",
    },

    salary: {
      dailySalary: {
        type: Number,
        default: 0,
      },
      fileName: {
        type: String,
        required: true,
      },
      mimeType: {
        type: String,
        required: true,
      },
      payablePercentage: {
        type: Number,
        default: 0,
      },
      payableAmount: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true }
);

attendanceSchema.index(
  { employeeId: 1, workDate: 1 },
  { unique: true }
);

attendanceSchema.index({ workDate: 1 });

export const Attendance = mongoose.model("Attendance", attendanceSchema);
