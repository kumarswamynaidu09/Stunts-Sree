import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import { works } from "@/content/works";
import {
  getAdjacentWorks,
  getAllWorkSlugs,
  getAllWorks,
  getWorkBySlug,
  isValidEmail,
  isValidSlug,
  validateProfile,
  validateWorks,
} from "@/lib/content";
import type { Work } from "@/types/portfolio";

describe("content validation", () => {
  it("validates the default owner profile without errors", () => {
    const result = validateProfile(profile);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(profile.displayName).toBe("Sree Stunt");
    expect(profile.imdbUrl).toBe("https://www.imdb.com/name/nm9951535/");
  });

  it("validates the default works list without errors", () => {
    const result = validateWorks(works);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(works.length).toBeGreaterThanOrEqual(20);
  });

  it("rejects invalid slugs and duplicate slugs", () => {
    const badWorks: Work[] = [
      {
        ...works[0],
        slug: "Invalid_Slug!",
      },
      {
        ...works[0],
        slug: "valid-slug",
      },
      {
        ...works[1],
        slug: "valid-slug",
      },
    ];

    const result = validateWorks(badWorks);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("invalid kebab-case slug"))).toBe(true);
    expect(result.errors.some((e) => e.includes("Duplicate work slug"))).toBe(true);
  });

  it("validates kebab-case slugs and emails", () => {
    expect(isValidSlug("night-overpass-pursuit")).toBe(true);
    expect(isValidSlug("Night_Overpass")).toBe(false);
    expect(isValidSlug("")).toBe(false);

    expect(isValidEmail("booking@example.com")).toBe(true);
    expect(isValidEmail("not-an-email")).toBe(false);
  });
});

describe("work queries", () => {
  it("returns works sorted by year descending", () => {
    const ordered = getAllWorks(works);
    for (let i = 1; i < ordered.length; i += 1) {
      expect(ordered[i - 1].year).toBeGreaterThanOrEqual(ordered[i].year);
    }
  });

  it("returns undefined for unknown or malformed slugs", () => {
    expect(getWorkBySlug("does-not-exist", works)).toBeUndefined();
    expect(getWorkBySlug("../etc/passwd", works)).toBeUndefined();
  });

  it("handles an empty works array gracefully", () => {
    expect(getAllWorks([])).toEqual([]);
    expect(getAllWorkSlugs([])).toEqual([]);
    expect(getAdjacentWorks("anything", [])).toEqual({});
  });

  it("resolves previous and next works in order", () => {
    const ordered = getAllWorks(works);
    if (ordered.length >= 3) {
      const middle = getAdjacentWorks(ordered[1].slug, works);
      expect(middle.previous?.slug).toBe(ordered[0].slug);
      expect(middle.next?.slug).toBe(ordered[2].slug);
    }
  });
});
