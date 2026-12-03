import React from "react";
import * as HelmetPackage from "react-helmet-async";
// Node prerender resolves the CommonJS entry; Vite resolves its ESM entry.
const { Helmet } = (Reflect.get(HelmetPackage, "default") ||
  HelmetPackage) as typeof HelmetPackage;
import { getCanonicalUrl, getSiteOrigin } from "@/lib/siteUrl";

type OgType = "website" | "article" | "profile";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  /** Alt text for the share image. Defaults to the show card's own alt. */
  imageAlt?: string;
  /** Pixel size of the share image. Defaults to the 1200×630 show card. */
  imageSize?: [number, number];
  /** Emitted as article:tag — only on article pages. */
  tags?: string[];
  url?: string;
  /** When true, emits robots noindex,nofollow — use for auth/private pages. */
  noindex?: boolean;
  /** Open Graph type. Defaults to "website". */
  type?: OgType;
  /** ISO 8601 datetime — used for og:article:published_time on article pages. */
  publishedTime?: string;
  /** ISO 8601 datetime — used for og:article:modified_time on article pages. */
  modifiedTime?: string;
  /** One or more JSON-LD objects to inject as <script type="application/ld+json">. */
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function toAbsoluteImage(image: string): string {
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  const origin = getSiteOrigin();
  return `${origin}${image.startsWith("/") ? image : `/${image}`}`;
}

const DEFAULT_IMAGE = "/podcast/og-podcast-v2.png";
const DEFAULT_IMAGE_ALT =
  "VANO Podcast — founders, on the record. Irish founder interviews from Galway with Ayush Puri and Michael Okocha.";

export const SEOHead = ({
  title,
  description,
  keywords = "VANO Podcast, Irish founders, entrepreneurship, Galway, Ireland, Ayush Puri, Michael Okocha",
  // 1200×630 PNG — the spec-compliant size / format for LinkedIn /
  // Slack / WhatsApp / Facebook / Twitter previews. The old /og.svg
  // rendered inconsistently across scrapers (many silently drop SVG).
  // VERSIONED: social platforms cache a link preview by image URL and several
  // (Snapchat, iMessage) offer no way to re-scrape, so a new card needs a new
  // URL. Keep in step with index.html and scripts/generate-og-image.py.
  image = DEFAULT_IMAGE,
  imageAlt,
  imageSize,
  tags = [],
  url: urlProp,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  jsonLd,
}: SEOHeadProps) => {
  const fullTitle = title.includes("VANO Podcast")
    ? title
    : `${title} | VANO Podcast`;
  const url = urlProp ?? getCanonicalUrl();
  const ogImageAbsolute = toAbsoluteImage(image);
  const jsonLdArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const isDefaultImage = image.endsWith(DEFAULT_IMAGE);
  const [imageWidth, imageHeight] =
    imageSize ?? (isDefaultImage ? [1200, 630] : []);
  const alt = imageAlt ?? (isDefaultImage ? DEFAULT_IMAGE_ALT : undefined);
  const imageType = /\.png$/i.test(image)
    ? "image/png"
    : /\.jpe?g$/i.test(image)
      ? "image/jpeg"
      : undefined;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1"
        }
      />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="VANO Podcast" />
      <meta property="og:locale" content="en_IE" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageAbsolute} />
      {/* Image dimensions + type help scrapers that don't download
           the image eagerly reserve the correct card shape. Assumes
           the default 1200x630 card; per-page images that pass a
           different `image` prop will still work — scrapers just fall
           back to probing the file. */}
      {imageType && <meta property="og:image:type" content={imageType} />}
      {imageWidth && (
        <meta property="og:image:width" content={String(imageWidth)} />
      )}
      {imageHeight && (
        <meta property="og:image:height" content={String(imageHeight)} />
      )}
      {alt && <meta property="og:image:alt" content={alt} />}
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" &&
        tags.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageAbsolute} />
      {alt && <meta name="twitter:image:alt" content={alt} />}

      {/* Structured data */}
      {jsonLdArray.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};
