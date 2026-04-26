import type { Metadata } from "next";
import { APP_NAME, APP_DESCRIPTION } from "@/lib/constants";

interface SeoProps {
  title?       : string;
  description? : string;
  image?       : string;
  noIndex?     : boolean;
}

export function generateSeoMetadata({
  title,
  description,
  image,
  noIndex,
}: SeoProps = {}): Metadata {
  const fullTitle = title ? `${title} — ${APP_NAME}` : APP_NAME;
  const desc      = description ?? APP_DESCRIPTION;

  return {
    title       : fullTitle,
    description : desc,
    robots      : noIndex ? "noindex,nofollow" : "index,follow",
    openGraph: {
      title       : fullTitle,
      description : desc,
      type        : "website",
      siteName    : APP_NAME,
      images      : image ? [{ url: image }] : [],
    },
    twitter: {
      card        : "summary_large_image",
      title       : fullTitle,
      description : desc,
      images      : image ? [image] : [],
    },
  };
}