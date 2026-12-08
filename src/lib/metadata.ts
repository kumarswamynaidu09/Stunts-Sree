import type { Metadata } from "next";
import { getProfile, getSiteUrl } from "@/lib/content";
import type { Work } from "@/types/portfolio";

const SOCIAL_PREVIEW_IMAGE = {
  url: "/images/brand/og-preview.jpg",
  width: 1024,
  height: 537,
  type: "image/jpeg",
  alt: "Sree Stunt — Stunt Director & Action Choreographer filmography collage",
};

export function buildSiteMetadata(): Metadata {
  const profile = getProfile();
  const siteUrl = getSiteUrl();
  const title = `${profile.displayName} — ${profile.role}`;
  const description = profile.tagline;

  return {
    metadataBase: siteUrl,
    title: {
      default: title,
      template: `%s — ${profile.displayName}`,
    },
    description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: "/",
      title,
      description,
      siteName: profile.displayName,
      images: [SOCIAL_PREVIEW_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_PREVIEW_IMAGE.url],
    },
  };
}

export function buildWorkMetadata(work: Work): Metadata {
  const profile = getProfile();
  const url = `/works/${work.slug}`;

  return {
    title: work.title,
    description: work.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: `${work.title} — ${profile.displayName}`,
      description: work.summary,
      images: [
        {
          url: work.poster.src,
          width: work.poster.width,
          height: work.poster.height,
          alt: work.poster.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${work.title} — ${profile.displayName}`,
      description: work.summary,
      images: [work.poster.src],
    },
  };
}
