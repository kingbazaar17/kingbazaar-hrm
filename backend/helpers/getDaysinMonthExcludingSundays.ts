export function getDaysinMonthExcludingSundays(year : number, month : number) {
  // month is 1-indexed (1 = January, 12 = December)
  const totalDays = new Date(year, month, 0).getDate();
  
  // Day of the week for the 1st of the month (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
  
  // Days until the first Sunday (0 if the 1st is already Sunday)
  const daysToFirstSunday = (7 - firstDayOfWeek) % 7;
  
  // Total Sundays in the month
  const sundays = 1 + Math.floor((totalDays - 1 - daysToFirstSunday) / 7);
  
  return totalDays - sundays;
}