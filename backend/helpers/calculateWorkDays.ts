export const calculateWorkingDays = (
  year: number,
  month: number,
  holidays: string[] = [],
) => {
  const totalDays = new Date(year, month, 0).getDate();

  const holidaySet = new Set(holidays);

  let workingDays = 0;

  for (let day = 1; day <= totalDays; day++) {
    const date = new Date(year, month - 1, day);

    const dateString =
      `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    if (date.getDay() !== 0 && !holidaySet.has(dateString)) {
      workingDays++;
    }
  }

  return {
    totalDays,
    workingDays,
  };
};