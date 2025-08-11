export function calculateTip(amount: number, tipPercent = 15): string {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    throw new Error("Amount must be a valid number");
  }
  if (amount < 0) throw new Error("Amount must be non-negative");
  const tip = (amount * tipPercent) / 100;
  return tip.toFixed(2);
}
