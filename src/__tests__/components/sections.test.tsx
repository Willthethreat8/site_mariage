/// <reference types="vitest/globals" />
import { render, screen } from "@testing-library/react";
import React from "react";

// Mock image imports for all section components
vi.mock("../../assets/3f82ff46a505d198a846b3826b9fd21c39d4d446.png", () => ({ default: "hero.png" }));
vi.mock("../../assets/couple-story.jpeg", () => ({ default: "couple.jpg" }));
vi.mock("../../assets/image1.jpeg", () => ({ default: "img1.jpg" }));
vi.mock("../../assets/image2.jpeg", () => ({ default: "img2.jpg" }));
vi.mock("../../assets/image3.jpeg", () => ({ default: "img3.jpg" }));
vi.mock("../../assets/image4.jpeg", () => ({ default: "img4.jpg" }));
vi.mock("../../assets/image5.jpeg", () => ({ default: "img5.jpg" }));

describe("BannerSection", () => {
  it("renders the couple names", async () => {
    const { BannerSection } = await import("../../app/components/BannerSection");
    render(<BannerSection />);
    expect(screen.getByText(/Breache & Lord-Yacine/i)).toBeInTheDocument();
  });

  it("renders the wedding date", async () => {
    const { BannerSection } = await import("../../app/components/BannerSection");
    render(<BannerSection />);
    expect(screen.getByText(/17 Juillet 2026/i)).toBeInTheDocument();
  });

  it("renders navigation links", async () => {
    const { BannerSection } = await import("../../app/components/BannerSection");
    render(<BannerSection />);
    expect(screen.getByText("Accueil")).toBeInTheDocument();
    expect(screen.getByText("RSVP")).toBeInTheDocument();
    expect(screen.getByText("Galerie")).toBeInTheDocument();
  });

  it("renders countdown numbers", async () => {
    const { BannerSection } = await import("../../app/components/BannerSection");
    render(<BannerSection />);
    // Countdown labels are lowercase (from Object.entries keys)
    expect(screen.getByText("jours")).toBeInTheDocument();
    expect(screen.getByText("heures")).toBeInTheDocument();
  });

  it("renders the CTA button", async () => {
    const { BannerSection } = await import("../../app/components/BannerSection");
    render(<BannerSection />);
    expect(screen.getByText(/Confirmer ma présence/i)).toBeInTheDocument();
  });
});

describe("WelcomeSection", () => {
  it("renders the welcome heading", async () => {
    const { WelcomeSection } = await import("../../app/components/WelcomeSection");
    render(<WelcomeSection />);
    expect(screen.getByText("Notre invitation")).toBeInTheDocument();
  });

  it("renders the religious text", async () => {
    const { WelcomeSection } = await import("../../app/components/WelcomeSection");
    render(<WelcomeSection />);
    expect(screen.getByText(/Shalom, que Dieu vous bénisse/i)).toBeInTheDocument();
  });

  it("renders the marriage invitation text", async () => {
    const { WelcomeSection } = await import("../../app/components/WelcomeSection");
    render(<WelcomeSection />);
    expect(screen.getByText(/heureux de vous convier à notre mariage/i)).toBeInTheDocument();
  });
});

describe("OurStorySection", () => {
  it("renders the story heading", async () => {
    const { OurStorySection } = await import("../../app/components/OurStorySection");
    render(<OurStorySection />);
    expect(screen.getByText("Notre histoire")).toBeInTheDocument();
  });

  it("renders the couple photo", async () => {
    const { OurStorySection } = await import("../../app/components/OurStorySection");
    render(<OurStorySection />);
    const img = screen.getByAltText("Breache & Lord-Yacine");
    expect(img).toBeInTheDocument();
  });

  it("renders the story text", async () => {
    const { OurStorySection } = await import("../../app/components/OurStorySection");
    render(<OurStorySection />);
    expect(screen.getByText(/née dans la foi/i)).toBeInTheDocument();
  });
});

describe("AgendaSection", () => {
  it("renders the programme heading", async () => {
    const { AgendaSection } = await import("../../app/components/AgendaSection");
    render(<AgendaSection />);
    expect(screen.getByText("Programme du mariage")).toBeInTheDocument();
  });

  it("renders all 4 events", async () => {
    const { AgendaSection } = await import("../../app/components/AgendaSection");
    render(<AgendaSection />);
    expect(screen.getByText(/La Dot/i)).toBeInTheDocument();
    expect(screen.getByText(/Mariage civil/i)).toBeInTheDocument();
    expect(screen.getByText(/Bénédiction nuptiale/i)).toBeInTheDocument();
    // "Apéritif" appears in both the title and detail text
    const aperitifElements = screen.getAllByText(/Apéritif/i);
    expect(aperitifElements.length).toBeGreaterThanOrEqual(1);
  });

  it("renders event locations", async () => {
    const { AgendaSection } = await import("../../app/components/AgendaSection");
    render(<AgendaSection />);
    expect(screen.getByText(/Pointe-Noire/i)).toBeInTheDocument();
    // Magny-en-Vexin appears in both Bénédiction and Apéritif
    const magnyElements = screen.getAllByText(/Magny-en-Vexin/i);
    expect(magnyElements.length).toBe(2);
  });
});

describe("InfoSection", () => {
  it("renders practical info heading", async () => {
    const { InfoSection } = await import("../../app/components/InfoSection");
    render(<InfoSection />);
    expect(screen.getByText("Informations pratiques")).toBeInTheDocument();
  });

  it("renders parking and transport cards", async () => {
    const { InfoSection } = await import("../../app/components/InfoSection");
    render(<InfoSection />);
    expect(screen.getByText("Parking")).toBeInTheDocument();
    expect(screen.getByText("Transport")).toBeInTheDocument();
  });
});

describe("GallerySection", () => {
  it("renders gallery heading", async () => {
    const { GallerySection } = await import("../../app/components/GallerySection");
    render(<GallerySection />);
    expect(screen.getByText("Galerie photos")).toBeInTheDocument();
  });

  it("renders 6 photos", async () => {
    const { GallerySection } = await import("../../app/components/GallerySection");
    render(<GallerySection />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(6);
  });
});

describe("FooterSection", () => {
  it("renders the couple names", async () => {
    const { FooterSection } = await import("../../app/components/FooterSection");
    render(<FooterSection />);
    expect(screen.getByText(/Breache & Lord-Yacine/i)).toBeInTheDocument();
  });

  it("renders the wedding date", async () => {
    const { FooterSection } = await import("../../app/components/FooterSection");
    render(<FooterSection />);
    expect(screen.getByText(/17 Juillet 2026/i)).toBeInTheDocument();
  });

  it("renders the copyright", async () => {
    const { FooterSection } = await import("../../app/components/FooterSection");
    render(<FooterSection />);
    expect(screen.getByText(/© 2026/i)).toBeInTheDocument();
  });
});
