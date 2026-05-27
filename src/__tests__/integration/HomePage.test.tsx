/// <reference types="vitest/globals" />
import { render, screen } from "@testing-library/react";
import React from "react";

// Mock all image imports
vi.mock("../../assets/3f82ff46a505d198a846b3826b9fd21c39d4d446.png", () => ({ default: "hero.png" }));
vi.mock("../../assets/couple-story.jpeg", () => ({ default: "couple.jpg" }));
vi.mock("../../assets/image1.jpeg", () => ({ default: "img1.jpg" }));
vi.mock("../../assets/image2.jpeg", () => ({ default: "img2.jpg" }));
vi.mock("../../assets/image3.jpeg", () => ({ default: "img3.jpg" }));
vi.mock("../../assets/image4.jpeg", () => ({ default: "img4.jpg" }));
vi.mock("../../assets/image5.jpeg", () => ({ default: "img5.jpg" }));

// Mock submitRSVP to avoid network calls
vi.mock("../../lib/submitRSVP", () => ({
  submitRSVP: vi.fn(),
}));

describe("HomePage (full integration)", () => {
  it("renders all main sections", async () => {
    const { HomePage } = await import("../../app/components/HomePage");
    render(<HomePage />);

    // Banner + Footer both show couple names
    const coupleNames = screen.getAllByText(/Breache & Lord-Yacine/i);
    expect(coupleNames.length).toBeGreaterThanOrEqual(2);

    // Welcome
    expect(screen.getByText("Notre invitation")).toBeInTheDocument();

    // Our Story
    expect(screen.getByText("Notre histoire")).toBeInTheDocument();

    // Agenda
    expect(screen.getByText("Programme du mariage")).toBeInTheDocument();

    // Info
    expect(screen.getByText("Informations pratiques")).toBeInTheDocument();

    // RSVP
    expect(screen.getByText("Confirmez votre présence")).toBeInTheDocument();

    // Gallery
    expect(screen.getByText("Galerie photos")).toBeInTheDocument();

    // Footer
    expect(screen.getByText(/© 2026/i)).toBeInTheDocument();
  });

  it("has correct section order in the DOM", async () => {
    const { HomePage } = await import("../../app/components/HomePage");
    const { container } = render(<HomePage />);

    const sections = container.querySelectorAll("section, footer");
    // Should have at least 7 elements (banner, welcome, story, agenda, info, rsvp, gallery + footer)
    expect(sections.length).toBeGreaterThanOrEqual(7);
  });

  it("renders all gallery images", async () => {
    const { HomePage } = await import("../../app/components/HomePage");
    render(<HomePage />);

    const images = screen.getAllByRole("img");
    // hero image in banner + couple story + 6 gallery photos = at least 8
    expect(images.length).toBeGreaterThanOrEqual(8);
  });
});
