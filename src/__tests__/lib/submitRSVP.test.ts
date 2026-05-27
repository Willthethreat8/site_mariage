/// <reference types="vitest/globals" />
import { buildPayload } from "../../lib/submitRSVP";
import type { RSVPFormData } from "../../types";

describe("buildPayload", () => {
  const baseData: RSVPFormData = {
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean@test.com",
    phone: "0612345678",
    attendance: "yes",
    isCouple: "no",
    partnerName: "",
    guestCount: "2",
    allergies: "",
    message: "Félicitations !",
  };

  it("maps attendance 'yes' to 'Oui'", () => {
    const payload = buildPayload(baseData);
    expect(payload.attendance).toBe("Oui");
  });

  it("maps attendance 'no' to 'Non'", () => {
    const payload = buildPayload({ ...baseData, attendance: "no" });
    expect(payload.attendance).toBe("Non");
  });

  it("maps isCouple 'yes' to 'Oui'", () => {
    const payload = buildPayload({ ...baseData, isCouple: "yes" });
    expect(payload.isCouple).toBe("Oui");
  });

  it("maps isCouple 'no' to 'Non'", () => {
    const payload = buildPayload(baseData);
    expect(payload.isCouple).toBe("Non");
  });

  it("preserves firstName and lastName", () => {
    const payload = buildPayload(baseData);
    expect(payload.firstName).toBe("Jean");
    expect(payload.lastName).toBe("Dupont");
  });

  it("defaults empty partnerName to empty string", () => {
    const payload = buildPayload({ ...baseData, partnerName: "" });
    expect(payload.partnerName).toBe("");
  });

  it("defaults empty guestCount to '0'", () => {
    const payload = buildPayload({ ...baseData, guestCount: "" });
    expect(payload.guestCount).toBe("0");
  });

  it("defaults empty allergies to empty string", () => {
    const payload = buildPayload({ ...baseData, allergies: "" });
    expect(payload.allergies).toBe("");
  });

  it("preserves message", () => {
    const payload = buildPayload(baseData);
    expect(payload.message).toBe("Félicitations !");
  });

  it("handles a full couple scenario", () => {
    const coupleData: RSVPFormData = {
      firstName: "Marie",
      lastName: "Martin",
      email: "marie@test.com",
      phone: "0698765432",
      attendance: "yes",
      isCouple: "yes",
      partnerName: "Pierre Martin",
      guestCount: "3",
      allergies: "Gluten",
      message: "Hâte d'y être !",
    };
    const payload = buildPayload(coupleData);
    expect(payload).toEqual({
      firstName: "Marie",
      lastName: "Martin",
      email: "marie@test.com",
      phone: "0698765432",
      attendance: "Oui",
      isCouple: "Oui",
      partnerName: "Pierre Martin",
      guestCount: "3",
      allergies: "Gluten",
      message: "Hâte d'y être !",
    });
  });
});

describe("submitRSVP", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("submits RSVP payload via fetch", async () => {
    const mockFetch = vi.mocked(fetch);
    mockFetch.mockResolvedValueOnce(new Response(null, { status: 200 }));

    const { submitRSVP } = await import("../../lib/submitRSVP");

    await submitRSVP({
      firstName: "Test",
      lastName: "User",
      email: "test@test.com",
      phone: "0600000000",
      attendance: "yes",
      isCouple: "no",
      partnerName: "",
      guestCount: "1",
      allergies: "",
      message: "",
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith(
      "https://formspree.io/f/YOUR_FORM_ID",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: "Test",
          lastName: "User",
          email: "test@test.com",
          phone: "0600000000",
          attendance: "Oui",
          isCouple: "Non",
          partnerName: "",
          guestCount: "1",
          allergies: "",
          message: "",
        }),
      }),
    );
  });

  it("throws when fetch fails", async () => {
    const mockFetch = vi.mocked(fetch);
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "Service indisponible" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const { submitRSVP } = await import("../../lib/submitRSVP");

    await expect(
      submitRSVP({
        firstName: "Fail",
        lastName: "Test",
        email: "fail@test.com",
        phone: "0600000000",
        attendance: "yes",
        isCouple: "no",
        partnerName: "",
        guestCount: "0",
        allergies: "",
        message: "",
      }),
    ).rejects.toThrow(/Service indisponible/);
  });
});
