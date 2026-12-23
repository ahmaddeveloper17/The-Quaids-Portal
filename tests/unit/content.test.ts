import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { museumArtifactSchema } from "@/schemas/artifact.schema";
import {
  historySourceSchema,
  imageCreditSchema,
  journeyChapterSchema,
  quotationSchema,
  timelineEventSchema,
} from "@/schemas/historical-content.schema";
import { speechSchema } from "@/schemas/speech.schema";
import { HOME_INTRODUCTION, JOURNEY_CHAPTERS } from "@/content/biography";
import {
  FAMILY_GENERATIONS,
  FAMILY_MEMBERS,
  FAMILY_MEMBER_COUNT,
  type FamilyMember,
} from "@/content/family";
import { IMAGE_CREDITS } from "@/content/image-credits";
import { MUSEUM_ARTIFACTS } from "@/content/museum";
import { QUOTATIONS } from "@/content/quotations";
import { SOURCE_IDS, SOURCES } from "@/content/sources";
import { SPEECHES } from "@/content/speeches";
import { TIMELINE_PREVIEW_EVENTS } from "@/content/timeline";
import { requireSource } from "@/lib/historical-sources";

const knownSourceIds = new Set<string>(SOURCE_IDS);

function expectImageExists(src: string) {
  const filePath = resolve(process.cwd(), "public", src.replace(/^\//, ""));
  expect(existsSync(filePath), `Missing public image: ${src}`).toBe(true);
}

describe("source registry", () => {
  it("contains valid, uniquely identified sources", () => {
    expect(SOURCES.length).toBeGreaterThanOrEqual(10);
    expect(new Set(SOURCE_IDS).size).toBe(SOURCE_IDS.length);

    for (const source of SOURCES) {
      expect(() => historySourceSchema.parse(source)).not.toThrow();
    }
  });
});

describe("image credits", () => {
  it("has a valid credit for every registered image", () => {
    for (const rawCredit of Object.values(IMAGE_CREDITS)) {
      const credit = imageCreditSchema.parse(rawCredit);

      if (credit.license.startsWith("CC BY")) {
        expect(credit.licenseUrl, `${credit.sourceTitle} needs a licence URL`).toBeTruthy();
      }

      if (credit.modifications) {
        expect(credit.modifications.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("homepage introduction", () => {
  it("validates its image and sources", () => {
    expect(HOME_INTRODUCTION.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(HOME_INTRODUCTION.paragraphs[0]).toContain("1876–1948");

    for (const id of HOME_INTRODUCTION.sourceIds) {
      expect(knownSourceIds.has(id), `Unknown source: ${id}`).toBe(true);
    }

    expectImageExists(HOME_INTRODUCTION.portrait.src);
    expectImageExists(HOME_INTRODUCTION.signature.src);
  });
});

describe("journey chapters", () => {
  it("contains five sequential, well-sourced chapters", () => {
    expect(JOURNEY_CHAPTERS).toHaveLength(5);
    expect(JOURNEY_CHAPTERS.map((chapter) => chapter.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
    ]);
    expect(new Set(JOURNEY_CHAPTERS.map((chapter) => chapter.id)).size).toBe(5);

    for (const chapter of JOURNEY_CHAPTERS) {
      expect(() => journeyChapterSchema.parse(chapter)).not.toThrow();
      expect(chapter.sourceIds.length).toBeGreaterThan(0);

      for (const id of chapter.sourceIds) {
        expect(knownSourceIds.has(id), `Unknown source: ${id}`).toBe(true);
      }

      expectImageExists(chapter.image.src);
    }
  });
});

describe("timeline preview", () => {
  it("contains eight ordered events with valid references", () => {
    expect(TIMELINE_PREVIEW_EVENTS).toHaveLength(8);

    const ids = TIMELINE_PREVIEW_EVENTS.map((event) => event.id);
    expect(new Set(ids).size).toBe(ids.length);

    const years = TIMELINE_PREVIEW_EVENTS.map((event) => Number(event.year));
    expect(years).toEqual([...years].sort((left, right) => left - right));
    expect(TIMELINE_PREVIEW_EVENTS[0]?.year).toBe("1876");
    expect(TIMELINE_PREVIEW_EVENTS.at(-1)?.year).toBe("1948");

    for (const event of TIMELINE_PREVIEW_EVENTS) {
      expect(() => timelineEventSchema.parse(event)).not.toThrow();

      for (const id of event.sourceIds) {
        expect(knownSourceIds.has(id), `Unknown source: ${id}`).toBe(true);
      }

      for (const relatedId of event.relatedIds) {
        expect(ids, `Unknown related event: ${relatedId}`).toContain(relatedId);
        expect(relatedId).not.toBe(event.id);
      }
    }
  });
});

describe("speeches", () => {
  it("contains verified, attributed transcripts and sourced historical audio", () => {
    expect(SPEECHES).toHaveLength(2);
    expect(new Set(SPEECHES.map((speech) => speech.slug)).size).toBe(2);

    for (const speech of SPEECHES) {
      expect(() => speechSchema.parse(speech)).not.toThrow();
      expect(speech.transcriptStatus).toMatch(/National Assembly of Pakistan/);

      const primarySource = requireSource(speech.sourceIds[0]);
      expect(primarySource.verificationStatus).toBe("verified-primary");
      expect(speech.originalSourceUrl).toBe(primarySource.url);

      for (const id of speech.sourceIds) {
        expect(knownSourceIds.has(id), `Unknown source: ${id}`).toBe(true);
      }

      if ("image" in speech && speech.image) {
        expectImageExists(speech.image.src);
      }
    }

    expect(SPEECHES[0]?.dateISO).toBe("1947-08-11");
    expect("audio" in SPEECHES[0] && SPEECHES[0].audio).toBeFalsy();
    expect(SPEECHES[1]?.dateISO).toBe("1947-08-14");
    expect("audio" in SPEECHES[1] && SPEECHES[1].audio?.embedUrl).toMatch(
      /^https:\/\/w\.soundcloud\.com\/player\//,
    );
  });
});

describe("quotations", () => {
  it("matches the official 11 August 1947 transcript and registry", () => {
    expect(QUOTATIONS).toHaveLength(4);
    expect(new Set(QUOTATIONS.map((quote) => quote.id)).size).toBe(4);
    expect(QUOTATIONS.map((quote) => quote.category)).toEqual([
      "Equality",
      "Justice",
      "Unity",
      "Welfare",
    ]);

    const address = SPEECHES[0];
    expect(address).toBeDefined();

    for (const quote of QUOTATIONS) {
      expect(() => quotationSchema.parse(quote)).not.toThrow();
      expect(quote.attribution).toBe("Muhammad Ali Jinnah");

      const source = requireSource(quote.sourceId);
      expect(source.verificationStatus).toBe("verified-primary");
      expect(quote.sourceUrl).toBe(source.url);
    }

    const equalCitizens = QUOTATIONS.find((quote) => quote.id === "equal-citizens");
    expect(equalCitizens?.text).toBe(address?.excerpt);
  });
});

describe("museum artifacts", () => {
  it("contains five uniquely identified artifacts with valid credits and images", () => {
    expect(MUSEUM_ARTIFACTS).toHaveLength(5);
    expect(new Set(MUSEUM_ARTIFACTS.map((artifact) => artifact.id)).size).toBe(5);
    expect(new Set(MUSEUM_ARTIFACTS.map((artifact) => artifact.slug)).size).toBe(5);

    for (const artifact of MUSEUM_ARTIFACTS) {
      expect(() => museumArtifactSchema.parse(artifact)).not.toThrow();

      for (const id of artifact.sourceIds) {
        expect(knownSourceIds.has(id), `Unknown source: ${id}`).toBe(true);
      }

      expectImageExists(artifact.image.src);
    }
  });
});

describe("family tree", () => {
  it("links generations to sourced members and checks every portrait file", () => {
    expect(FAMILY_MEMBER_COUNT).toBe(17);
    const memberIds = FAMILY_MEMBERS.map((member) => member.id);
    expect(new Set(memberIds).size).toBe(memberIds.length);

    const generationalIds = FAMILY_GENERATIONS.flatMap((generation) => generation.memberIds);
    expect([...generationalIds].sort()).toEqual([...memberIds].sort());

    const members: ReadonlyArray<FamilyMember> = FAMILY_MEMBERS;
    for (const member of members) {
      expect(member.sourceIds.length).toBeGreaterThan(0);

      for (const id of member.sourceIds) {
        expect(knownSourceIds.has(id), `Unknown source: ${id}`).toBe(true);
      }

      if (member.photo) {
        expectImageExists(member.photo.src);
        expect(member.photo.credit.length).toBeGreaterThan(0);
        expect(member.photo.license.length).toBeGreaterThan(0);
        expect(member.photo.sourceUrl).toMatch(/^https:\/\//);

        if (member.photo.license.startsWith("CC BY")) {
          expect(member.photo.licenseUrl, `${member.name} needs a licence URL`).toBeTruthy();
        }
      }
    }
  });
});

describe("homepage static images", () => {
  it("includes the hero portrait and final tribute photograph", () => {
    expectImageExists("/images/portraits/jinnah-1945.webp");
    expectImageExists("/images/locations/mazar-e-quaid-night.webp");
  });
});
