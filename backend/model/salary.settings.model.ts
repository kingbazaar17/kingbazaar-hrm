
import mongoose, { Model, mongo, Schema } from "mongoose";
import { GRACE_PERIOD } from "../utils/constansts/gracetime";

const salarySettingsSchema = new Schema(  
  {
    absentDayDeduction : {
      type : Number,
      default : 0, // this will be applied only for absent employees
    },
    graceDaysAllowed: {
      type: Number,
      default: GRACE_PERIOD,
    },

    deductionPercentages: {
      type: [
        {
          fromTime: {
            type: String,
            required: true,
          },
          toTime: {
            type: String,
            required: true,
          },
          percentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
          },
        },
      ],
      default: [
        { fromTime: "10:21", toTime: "10:59", percentage: 2 },
        { fromTime: "11:00", toTime: "11:59", percentage: 5 },
        { fromTime: "12:00", toTime: "12:59", percentage: 7 },
        { fromTime: "13:00", toTime: "13:59", percentage: 10 },
        { fromTime: "14:00", toTime: "14:59", percentage: 15 },
        { fromTime: "15:00", toTime: "15:59", percentage: 20 },
        { fromTime: "16:00", toTime: "17:59", percentage: 30 },
        { fromTime: "18:00", toTime: "23:59", percentage: 100 },
      ],
    },
  },
  { timestamps: true }
);
export type SalarySettingsType = mongoose.InferSchemaType<typeof salarySettingsSchema>;
export const SalarySettings : Model<SalarySettingsType> =
  mongoose.models.SalarySettings as Model<SalarySettingsType> ||
  mongoose.model("SalarySettings", salarySettingsSchema);
