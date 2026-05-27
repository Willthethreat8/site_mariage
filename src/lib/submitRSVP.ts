import type { RSVPFormData, RSVPPayload } from "../types";
import { EMAIL_SUBMISSION_URL } from "../config/wedding";

/** Transform form data into the payload shape expected by the email endpoint */
export function buildPayload(data: RSVPFormData): RSVPPayload {
  return {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email || "",
    phone: data.phone || "",
    attendance: data.attendance === "yes" ? "Oui" : "Non",
    isCouple: data.isCouple === "yes" ? "Oui" : "Non",
    partnerName: data.partnerName || "",
    guestCount: data.guestCount || "0",
    allergies: data.allergies || "",
    message: data.message || "",
  };
}

/** Submit RSVP to the configured email/form service endpoint. */
export async function submitRSVP(data: RSVPFormData): Promise<void> {
  const payload = buildPayload(data);
  const response = await fetch(EMAIL_SUBMISSION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage = `Erreur lors de l'envoi du formulaire (${response.status})`;
    try {
      const body = await response.json();
      if (body?.error) {
        errorMessage += `: ${body.error}`;
      }
    } catch {
      // ignore parse failures
    }
    throw new Error(errorMessage);
  }
}
