import { profile } from "@/content/profile";
import { works } from "@/content/works";
import type { Profile, ValidationResult, Work } from "@/types/portfolio";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateProfile(data: Profile): ValidationResult {
  const errors: string[] = [];

  if (!data.displayName.trim()) {
    errors.push("Profile displayName is required.");
  }
  if (!data.role.trim()) {
    errors.push("Profile role is required.");
  }
  if (!data.tagline.trim()) {
    errors.push("Profile tagline is required.");
  }
  if (!data.bio.length || data.bio.some((paragraph) => !paragraph.trim())) {
    errors.push("Profile bio must include at least one non-empty paragraph.");
  }
  if (!data.portrait.src.trim() || !data.portrait.alt.trim()) {
    errors.push("Profile portrait requires both src and descriptive alt text.");
  }
  if (!data.heroPoster.src.trim() || !data.heroPoster.alt.trim()) {
    errors.push("Profile heroPoster requires both src and descriptive alt text.");
  }
  if (!isValidEmail(data.email)) {
    errors.push("Profile email must be a valid email address.");
  }

  return { valid: errors.length === 0, errors };
}

export function validateWorks(items: Work[]): ValidationResult {
  const errors: string[] = [];
  const seenSlugs = new Set<string>();

  for (const work of items) {
    if (!isValidSlug(work.slug)) {
      errors.push(`Work "${work.title || "(untitled)"}" has invalid kebab-case slug "${work.slug}".`);
    } else if (seenSlugs.has(work.slug)) {
      errors.push(`Duplicate work slug "${work.slug}".`);
    } else {
      seenSlugs.add(work.slug);
    }

    if (!work.title.trim()) {
      errors.push(`Work "${work.slug}" is missing a title.`);
    }
    if (!work.role.trim()) {
      errors.push(`Work "${work.slug}" is missing a role.`);
    }
    if (!Number.isInteger(work.year) || work.year < 1900 || work.year > 2100) {
      errors.push(`Work "${work.slug}" has an invalid year "${work.year}".`);
    }
    if (!work.summary.trim()) {
      errors.push(`Work "${work.slug}" is missing a summary.`);
    }
    if (!work.poster.src.trim() || !work.poster.alt.trim()) {
      errors.push(`Work "${work.slug}" requires poster src and descriptive alt text.`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function getProfile(): Profile {
  const envEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return {
    ...profile,
    email: envEmail && isValidEmail(envEmail) ? envEmail : profile.email,
  };
}

export function getAllWorks(source: Work[] = works): Work[] {
  return [...source].sort((a, b) => b.year - a.year);
}

export function getFeaturedWorks(source: Work[] = works): Work[] {
  return getAllWorks(source).filter((work) => work.featured);
}

export function getWorkBySlug(slug: string, source: Work[] = works): Work | undefined {
  if (!isValidSlug(slug)) {
    return undefined;
  }
  return source.find((work) => work.slug === slug);
}

export function getAllWorkSlugs(source: Work[] = works): string[] {
  return source.filter((work) => isValidSlug(work.slug)).map((work) => work.slug);
}

export function getAdjacentWorks(
  slug: string,
  source: Work[] = works,
): { previous?: Work; next?: Work } {
  const ordered = getAllWorks(source);
  const index = ordered.findIndex((work) => work.slug === slug);
  if (index === -1) {
    return {};
  }
  return {
    previous: index > 0 ? ordered[index - 1] : undefined,
    next: index < ordered.length - 1 ? ordered[index + 1] : undefined,
  };
}

export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const vercelPreview = process.env.VERCEL_URL?.trim();

  const raw =
    configured ||
    (vercelProd ? `https://${vercelProd}` : undefined) ||
    (vercelPreview ? `https://${vercelPreview}` : undefined) ||
    "https://stuntssree.vercel.app";

  try {
    return new URL(raw);
  } catch {
    return new URL("https://stuntssree.vercel.app");
  }
}
