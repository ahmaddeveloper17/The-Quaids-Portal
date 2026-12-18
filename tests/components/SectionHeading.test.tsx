import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

describe("Container", () => {
  it("renders a semantic element with gutter padding and size constraint", () => {
    render(
      <Container as="section" size="content" data-testid="container">
        Content
      </Container>,
    );

    const container = screen.getByTestId("container");

    expect(container.tagName).toBe("SECTION");
    expect(container.className).toContain("max-w-content");
    expect(container.className).toContain("px-[var(--gutter)]");
  });
});

describe("SectionHeading", () => {
  it("renders an eyebrow, heading, and description", () => {
    render(
      <SectionHeading eyebrow="Chapter One" title="The Beginning" description="Karachi, 1876." />,
    );

    expect(screen.getByText("Chapter One")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "The Beginning" })).toBeInTheDocument();
    expect(screen.getByText("Karachi, 1876.")).toBeInTheDocument();
  });

  it("supports centered layouts on light surfaces", () => {
    render(<SectionHeading title="Vision" align="center" theme="onLight" as="h3" />);

    const heading = screen.getByRole("heading", { level: 3, name: "Vision" });

    expect(heading).toBeInTheDocument();
    expect(heading.className).toContain("text-charcoal");
  });
});
