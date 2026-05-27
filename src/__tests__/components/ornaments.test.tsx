/// <reference types="vitest/globals" />
import { render, screen } from "@testing-library/react";
import React from "react";
import {
  FloralDivider,
  CornerOrnament,
  WaveSeparator,
  FloatingParticles,
  OrnamentalQuote,
  DiamondLine,
  MonogramWatermark,
  WeddingRings,
  LeafVine,
  PulsingHeart,
  DecorativeFrame,
} from "../../app/components/Ornaments";

describe("Ornament components", () => {
  it("renders FloralDivider as SVG", () => {
    const { container } = render(<FloralDivider />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders CornerOrnament as SVG", () => {
    const { container } = render(<CornerOrnament />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders WaveSeparator as SVG", () => {
    const { container } = render(<WaveSeparator />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders WaveSeparator with flip", () => {
    const { container } = render(<WaveSeparator flip />);
    const wrapper = container.firstElementChild;
    expect(wrapper?.className).toContain("rotate-180");
  });

  it("renders FloatingParticles with correct count", () => {
    const { container } = render(<FloatingParticles count={5} />);
    // Each particle is a motion div inside the outer div
    const particles = container.querySelectorAll("[style]");
    // There should be at least 5 particle elements
    expect(particles.length).toBeGreaterThanOrEqual(5);
  });

  it("renders OrnamentalQuote as SVG", () => {
    const { container } = render(<OrnamentalQuote />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders DiamondLine with SVG diamonds", () => {
    const { container } = render(<DiamondLine />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThanOrEqual(2);
  });

  it("renders MonogramWatermark with B&L text", () => {
    render(<MonogramWatermark />);
    expect(screen.getByText("B&L")).toBeInTheDocument();
  });

  it("renders WeddingRings as SVG", () => {
    const { container } = render(<WeddingRings />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders LeafVine as SVG", () => {
    const { container } = render(<LeafVine />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders LeafVine flipped", () => {
    const { container } = render(<LeafVine flip />);
    const svg = container.querySelector("svg");
    expect(svg?.className.baseVal).toContain("-scale-x-100");
  });

  it("renders PulsingHeart as SVG", () => {
    const { container } = render(<PulsingHeart />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders DecorativeFrame with children", () => {
    render(
      <DecorativeFrame>
        <p>Test child</p>
      </DecorativeFrame>
    );
    expect(screen.getByText("Test child")).toBeInTheDocument();
  });

  it("applies custom color to FloralDivider", () => {
    const { container } = render(<FloralDivider color="#ff0000" />);
    const path = container.querySelector("path");
    expect(path?.getAttribute("stroke")).toBe("#ff0000");
  });

  it("applies custom className to CornerOrnament", () => {
    const { container } = render(<CornerOrnament className="test-class" />);
    const svg = container.querySelector("svg");
    expect(svg?.className.baseVal).toContain("test-class");
  });
});
