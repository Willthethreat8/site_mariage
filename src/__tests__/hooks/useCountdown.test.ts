/// <reference types="vitest/globals" />
import { getTimeLeft } from "../../hooks/useCountdown";

describe("getTimeLeft", () => {
  it("returns zeros when the target is in the past", () => {
    const past = new Date("2020-01-01T00:00:00");
    const result = getTimeLeft(past);
    expect(result).toEqual({ jours: 0, heures: 0, minutes: 0, secondes: 0 });
  });

  it("computes correct days for a future date", () => {
    const now = Date.now();
    const inTenDays = new Date(now + 10 * 24 * 60 * 60 * 1000 + 1000);
    const result = getTimeLeft(inTenDays);
    expect(result.jours).toBe(10);
  });

  it("computes correct hours within a day", () => {
    const now = Date.now();
    const inFiveHours = new Date(now + 5 * 60 * 60 * 1000 + 30 * 1000);
    const result = getTimeLeft(inFiveHours);
    expect(result.jours).toBe(0);
    expect(result.heures).toBe(5);
  });

  it("computes correct minutes within an hour", () => {
    const now = Date.now();
    const in45Minutes = new Date(now + 45 * 60 * 1000 + 10 * 1000);
    const result = getTimeLeft(in45Minutes);
    expect(result.minutes).toBe(45);
  });

  it("never returns negative values", () => {
    const wayPast = new Date("1999-01-01");
    const result = getTimeLeft(wayPast);
    Object.values(result).forEach((val) => {
      expect(val).toBeGreaterThanOrEqual(0);
    });
  });

  it("handles the wedding date specifically", () => {
    const weddingDate = new Date("2026-07-17T10:00:00");
    const result = getTimeLeft(weddingDate);
    // Since the current date is April 4, 2026, there should be ~104 days left
    expect(result.jours).toBeGreaterThan(90);
    expect(result.jours).toBeLessThan(120);
  });
});
