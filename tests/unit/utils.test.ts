import { describe, expect, it } from "vitest";

import { cn, formatIndex, toAbsoluteUrl } from "@/lib/utils";

describe("cn", () => {
  it("joins truthy class names with spaces", () => {
    expect(cn("base", "active", undefined, null, false, "extra")).toBe("base active extra");
  });

  it("returns an empty string when no class names are provided", () => {
    expect(cn()).toBe("");
  });
});

describe("formatIndex", () => {
  it("pads single digit numbers to two characters", () => {
    expect(formatIndex(1)).toBe("01");
    expect(formatIndex(9)).toBe("09");
  });

  it("keeps multi-digit numbers intact", () => {
    expect(formatIndex(12)).toBe("12");
    expect(formatIndex(150)).toBe("150");
  });
});

describe("toAbsoluteUrl", () => {
  it("normalizes the root path", () => {
    expect(toAbsoluteUrl("https://example.com/", "/")).toBe("https://example.com/");
    expect(toAbsoluteUrl("https://example.com", "")).toBe("https://example.com/");
  });

  it("joins a path without duplicating slashes", () => {
    expect(toAbsoluteUrl("https://example.com/", "/biography")).toBe(
      "https://example.com/biography",
    );
    expect(toAbsoluteUrl("https://example.com", "timeline")).toBe("https://example.com/timeline");
  });
});
