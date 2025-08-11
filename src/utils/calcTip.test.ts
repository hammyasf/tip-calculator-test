import { calculateTip } from "./calcTip";

describe("calculateTip", () => {
  it("calculates 15% tip for 35 => 5.25", () => {
    expect(calculateTip(35)).toBe("5.25");
  });

  it("calculates custom tip 20% for 100 => 20.00", () => {
    expect(calculateTip(100, 20)).toBe("20.00");
  });

  it("throws on negative amounts", () => {
    expect(() => calculateTip(-5)).toThrow("Amount must be non-negative");
  });

  it("throws on non-number input", () => {
    // @ts-expect-error for testing invalid input
    expect(() => calculateTip("foo")).toThrow("Amount must be a valid number");
  });
});
