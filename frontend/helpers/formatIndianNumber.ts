export const formatIndianNumber = (value: string) => {
  const cleaned = value.replace(/[^0-9.]/g, "");
  const [integer = "", ...decimalParts] = cleaned.split(".");

  const lastThree = integer.slice(-3);
  const remaining = integer.slice(0, -3);

  const formattedRemaining = remaining.replace(
    /\B(?=(\d{2})+(?!\d))/g,
    ","
  );

  const formattedInteger = remaining
    ? `${formattedRemaining},${lastThree}`
    : lastThree;

  return decimalParts.length
    ? `${formattedInteger}.${decimalParts.join("").slice(0, 2)}`
    : formattedInteger;
};