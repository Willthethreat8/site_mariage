/// <reference types="vitest/globals" />
import { WEDDING_DATE, COUPLE, COLORS, NAV_ITEMS, EMAIL_SUBMISSION_URL } from "../../config/wedding";

describe("wedding config", () => {
  it("has correct wedding date", () => {
    expect(WEDDING_DATE.getFullYear()).toBe(2026);
    expect(WEDDING_DATE.getMonth()).toBe(6); // July = 6 (0-indexed)
    expect(WEDDING_DATE.getDate()).toBe(17);
  });

  it("has correct couple names", () => {
    expect(COUPLE.bride).toBe("Breache");
    expect(COUPLE.groom).toBe("Lord-Yacine");
    expect(COUPLE.monogram).toBe("B&L");
  });

  it("has valid primary color", () => {
    expect(COLORS.primary).toMatch(/^#[0-9a-f]{6}$/i);
    expect(COLORS.primary).toBe("#4a6fa5");
  });

  it("has all navigation items", () => {
    expect(NAV_ITEMS).toContain("Accueil");
    expect(NAV_ITEMS).toContain("Histoire");
    expect(NAV_ITEMS).toContain("Programme");
    expect(NAV_ITEMS).toContain("RSVP");
    expect(NAV_ITEMS).toContain("Galerie");
    expect(NAV_ITEMS.length).toBe(5);
  });

  it("has a valid email submission URL", () => {
    expect(EMAIL_SUBMISSION_URL).toMatch(/^https:\/\/formspree\.io\/f\//);
  });
});
