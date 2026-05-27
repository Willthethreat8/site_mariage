/// <reference types="vitest/globals" />
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";

// Mock the submitRSVP function
vi.mock("../../lib/submitRSVP", () => ({
  submitRSVP: vi.fn(),
}));

// Mock image imports
vi.mock("../../assets/3f82ff46a505d198a846b3826b9fd21c39d4d446.png", () => ({ default: "hero.png" }));

describe("RSVPForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the form with required fields", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    render(<RSVPForm />);

    expect(screen.getByText("Confirmez votre présence")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Votre prénom")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Votre nom")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("votre@email.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("06 12 34 56 78")).toBeInTheDocument();
    expect(screen.getByText("Oui, avec joie !")).toBeInTheDocument();
    expect(screen.getByText("Non, désolé(e)")).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty required fields", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    const user = userEvent.setup();
    render(<RSVPForm />);

    const submitButton = screen.getByText("Envoyer ma réponse");
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Le prénom est requis")).toBeInTheDocument();
      expect(screen.getByText("Le nom est requis")).toBeInTheDocument();
    });
  });

  it("submits successfully with valid data", async () => {
    const { submitRSVP } = await import("../../lib/submitRSVP");
    const mockSubmit = vi.mocked(submitRSVP);
    mockSubmit.mockResolvedValue(undefined);

    const { RSVPForm } = await import("../../app/components/RSVPForm");
    const user = userEvent.setup();
    render(<RSVPForm />);

    await user.type(screen.getByPlaceholderText("Votre prénom"), "Jean");
    await user.type(screen.getByPlaceholderText("Votre nom"), "Dupont");
    await user.type(screen.getByPlaceholderText("votre@email.com"), "jean@test.com");
    await user.type(screen.getByPlaceholderText("06 12 34 56 78"), "0612345678");

    const submitButton = screen.getByText("Envoyer ma réponse");
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Merci pour votre réponse !")).toBeInTheDocument();
    });

    expect(mockSubmit).toHaveBeenCalledTimes(1);
  });

  it("shows error message when submission fails", async () => {
    const { submitRSVP } = await import("../../lib/submitRSVP");
    const mockSubmit = vi.mocked(submitRSVP);
    mockSubmit.mockRejectedValue(new Error("Network error"));

    const { RSVPForm } = await import("../../app/components/RSVPForm");
    const user = userEvent.setup();
    render(<RSVPForm />);

    await user.type(screen.getByPlaceholderText("Votre prénom"), "Jean");
    await user.type(screen.getByPlaceholderText("Votre nom"), "Dupont");
    await user.type(screen.getByPlaceholderText("votre@email.com"), "jean@test.com");
    await user.type(screen.getByPlaceholderText("06 12 34 56 78"), "0612345678");

    const submitButton = screen.getByText("Envoyer ma réponse");
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Une erreur est survenue. Veuillez réessayer.")).toBeInTheDocument();
    });
  });

  it("renders couple fields when 'couple' is selected", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    render(<RSVPForm />);

    // The couple question should be visible since attendance defaults to "yes"
    expect(screen.getByText(/Vous confirmez en tant que couple/i)).toBeInTheDocument();
  });

  it("shows the deadline text", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    render(<RSVPForm />);

    expect(screen.getByText(/Répondez avant le 15 juin 2026/i)).toBeInTheDocument();
  });

  it("renders the guest count field", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    render(<RSVPForm />);

    expect(screen.getByText("Nombre d'accompagnants")).toBeInTheDocument();
  });

  it("renders the allergies field", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    render(<RSVPForm />);

    expect(screen.getByPlaceholderText(/Indiquez vos allergies/i)).toBeInTheDocument();
  });

  it("renders the message field", async () => {
    const { RSVPForm } = await import("../../app/components/RSVPForm");
    render(<RSVPForm />);

    expect(screen.getByPlaceholderText(/Partagez un mot/i)).toBeInTheDocument();
  });
});
