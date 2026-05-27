/** Wedding date & time */
export const WEDDING_DATE = new Date("2026-07-17T10:00:00");

/** Couple info */
export const COUPLE = {
  bride: "Breache",
  brideFull: "Breache NKELA",
  groom: "Lord-Yacine",
  groomFull: "Lord-Yacine Ngoma",
  monogram: "B&L",
} as const;

/** Color palette */
export const COLORS = {
  primary: "#4a6fa5",
  dark: "#1a2e4a",
  light: "#8ab4f8",
  bg: "#f7f9fc",
  card: "#f0f4fa",
  border: "#d0daea",
  text: "#3a4a5a",
  textMuted: "#5a6a7a",
  textLight: "#7a8a9a",
} as const;

/** Email submission endpoint. Replace with your form/email service URL. */
export const EMAIL_SUBMISSION_URL =
  "https://formspree.io/f/YOUR_FORM_ID";

/** Nav items in the banner */
export const NAV_ITEMS = ["Accueil", "Histoire", "Programme", "RSVP", "Galerie"] as const;
