import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button, ButtonLink, buttonStyles } from "@/components/shared/Button";

describe("Button", () => {
  it("renders a native button with default primary styles", () => {
    render(<Button>Explore</Button>);

    const button = screen.getByRole("button", { name: "Explore" });

    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("bg-gold");
    expect(button.className).toContain("text-deep-green");
  });

  it("supports secondary and outline-dark variants", () => {
    render(
      <>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outlineDark" size="lg">
          Outline
        </Button>
      </>,
    );

    expect(screen.getByRole("button", { name: "Secondary" }).className).toContain("border-gold/40");
    expect(screen.getByRole("button", { name: "Outline" }).className).toContain("h-12");
  });

  it("handles clicks and disabled state", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <>
        <Button onClick={onClick}>Clickable</Button>
        <Button disabled>Disabled</Button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Clickable" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    const disabled = screen.getByRole("button", { name: "Disabled" });
    expect(disabled).toBeDisabled();
    expect(disabled.className).toContain("disabled:opacity-50");
  });

  it("exposes composed styles through buttonStyles", () => {
    const styles = buttonStyles({ variant: "primary", size: "sm", className: "custom-class" });

    expect(styles).toContain("bg-gold");
    expect(styles).toContain("h-9");
    expect(styles).toContain("custom-class");
  });
});

describe("ButtonLink", () => {
  it("renders an anchor that points to the target route", () => {
    render(
      <ButtonLink href="/biography" variant="secondary">
        Read Biography
      </ButtonLink>,
    );

    const link = screen.getByRole("link", { name: "Read Biography" });

    expect(link).toHaveAttribute("href", "/biography");
    expect(link.className).toContain("border-gold/40");
  });
});
