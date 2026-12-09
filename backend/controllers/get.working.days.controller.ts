import type { Request, Response } from "express";
import Holiday from "../model/holidays";
export const getWorkingDaysController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { month } = req.params; // YYYY-MM

    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid month format. Use YYYY-MM.",
      });
    }

    const [year, monthNumber] = month.split("-").map(Number);

    const totalDays = new Date(
      Date.UTC(year, monthNumber, 0),
    ).getUTCDate();

    const startDate = `${month}-01`;
    const endDate = `${month}-${String(totalDays).padStart(2, "0")}`;

    const holidays = await Holiday.find({
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    }).lean();

    const holidayDates = new Set<string>();

    for (const holiday of holidays) {
      const start = holiday.startDate > startDate
        ? holiday.startDate
        : startDate;

      const end = holiday.endDate < endDate
        ? holiday.endDate
        : endDate;

      for (
        let date = new Date(`${start}T12:00:00Z`);
        date <= new Date(`${end}T12:00:00Z`);
        date.setUTCDate(date.getUTCDate() + 1)
      ) {
        holidayDates.add(date.toISOString().slice(0, 10));
      }
    }

    const workDates: string[] = [];

    for (let day = 1; day <= totalDays; day++) {
      const date = `${month}-${String(day).padStart(2, "0")}`;

      const weekday = new Date(
        Date.UTC(year, monthNumber - 1, day),
      ).getUTCDay();

      if (weekday === 0) continue; // Sunday
      if (holidayDates.has(date)) continue;

      workDates.push(date);
    }

    return res.status(200).json({
      success: true,
      month,
      totalWorkingDays: workDates.length,
      workDates,
    });
  } catch (error) {
    console.error("Get working days error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to calculate working days.",
    });
  }
};