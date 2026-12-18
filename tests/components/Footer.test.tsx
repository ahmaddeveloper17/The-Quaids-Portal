import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Footer } from "@/components/layout/Footer";
import { NAV_LINKS } from "@/lib/constants";

describe("Footer", () => {
  it("links to every primary route from the navigation model", () => {
    render(<Footer />);

    const hrefs = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href): href is string => Boolean(href));

    for (const link of NAV_LINKS) {
      expect(hrefs).toContain(link.href);
    }

    expect(hrefs).toContain("/");
  });

  it("renders the anniversary and a properly tagged Urdu line", () => {
    render(<Footer />);

    expect(screen.getByText(/1876–2026 \| 150 Years of Legacy/)).toBeInTheDocument();

    const urdu = screen.getByText("قائدِ اعظم محمد علی جناح");
    expect(urdu).toHaveAttribute("lang", "ur");
    expect(urdu).toHaveAttribute("dir", "rtl");
  });
});
