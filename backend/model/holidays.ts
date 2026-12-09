import mongoose, { Schema, model} from "mongoose";

const holidaySchema = new Schema(
  {
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      required: true,
    },
    totalDays: {
      type: Number,
      required: true,
    },
    reason: {
      type: String,
      trim: true,
      default: "Company Holiday",
    },
    createdBy: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Holiday = mongoose.models.Holiday || model("Holiday", holidaySchema);

export default Holiday;