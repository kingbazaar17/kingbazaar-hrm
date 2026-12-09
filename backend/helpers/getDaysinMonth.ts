export function getDaysInMonth(year : number, month : number) {
  // month is 1-indexed (1 = January, 12 = December)
  return new Date(year, month, 0).getDate();
}