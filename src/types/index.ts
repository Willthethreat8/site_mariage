/** RSVP form field types */
export type RSVPFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  attendance: "yes" | "no";
  isCouple: "yes" | "no";
  partnerName: string;
  guestCount: string;
  allergies: string;
  message: string;
};

/** RSVP payload sent to Google Sheets */
export type RSVPPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  attendance: "Oui" | "Non";
  isCouple: "Oui" | "Non";
  partnerName: string;
  guestCount: string;
  allergies: string;
  message: string;
};

/** Countdown time units */
export type CountdownTime = {
  jours: number;
  heures: number;
  minutes: number;
  secondes: number;
};

/** Wedding event in the agenda */
export type WeddingEvent = {
  icon: React.ComponentType<{ className?: string }>;
  date: string;
  title: string;
  place: string;
  detail: string;
  flag: string;
};
