import { SalarySettings } from "../model/salary.settings.model"; 
import connectDB from "../utils/db"; 
export const initializeSalarySettings = async () => {
  await connectDB();
  const settings = await SalarySettings.findOneAndUpdate(
    {},
    { $setOnInsert: {} },
    {
      upsert: true,
      returnDocument : "after",
      setDefaultsOnInsert: true,
    }
  );
 console.log("Salary Settings initialized");
 
  return settings;
};