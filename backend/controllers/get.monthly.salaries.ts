import type { Request, Response } from "express";
import connectDB from "../utils/db";
import { MonthlySalary } from "../model/monthly.salary.model";
export const getMonthlySalaries = async (
  req: Request,
  res: Response
) => {
  await connectDB();
  const search = String(req.query.search ?? "").trim();

  const match: Record<string, unknown> = {};

  if (search) {
    match.employeeId = {
      $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  }

  const salaries = await MonthlySalary.aggregate([
    { $match: match },

    {
      $addFields: {
        latestWorkDate: {
          $max: "$deductions.workDate",
        },
        deductions: {
          $sortArray: {
            input: { $ifNull: ["$deductions", []] },
            sortBy: { workDate: -1, checkIn: -1 },
          },
        },
      },
    },

    {
      $sort: {
        latestWorkDate: -1,
        month: -1,
        updatedAt: -1,
      },
    },
  ]);

  return res.status(200).json({
    success: true,
    data: salaries,
  });
};