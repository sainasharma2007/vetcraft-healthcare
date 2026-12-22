import React from "react";

/**
 * Per-page <title> and meta tags.
 *
 * React 19 hoists <title>, <meta> and <link> rendered anywhere in the tree
 * up into <head>, so no helmet library is needed.
 *
 * When the custom domain goes live, change SITE_URL below — it's the only
 * place in the frontend that needs it.
 */
export const SITE_URL = "https://vetcraft.vercel.app";

const DEFAULT_TITLE =
  "VetCraft Healthcare — Veterinary Medicines & Feed Supplements";

const DEFAULT_DESCRIPTION =
  "VetCraft Healthcare supplies veterinary medicines and animal feed supplements for cattle, buffalo, goats and sheep across India.";

const PageMeta = ({ title, description, path = "", image = "/logo.png" }) => {
  const fullTitle = title ? `${title} — VetCraft Healthcare` : DEFAULT_TITLE;
  const desc = description || DEFAULT_DESCRIPTION;
  const url = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content="VetCraft Healthcare" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
};

export default PageMeta;