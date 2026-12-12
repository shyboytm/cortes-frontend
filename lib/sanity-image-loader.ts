import type { ImageLoaderProps } from "next/image";

const SANITY_CDN_ORIGIN = "https://cdn.sanity.io/";
const DEFAULT_QUALITY = 75;

export default function sanityImageLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith(SANITY_CDN_ORIGIN)) return src;

  const url = new URL(src);
  const params = url.searchParams;
  const sourceWidth = Number(params.get("w")) || 0;
  const sourceHeight = Number(params.get("h")) || 0;
  const targetWidth = sourceWidth ? Math.min(width, sourceWidth) : width;

  if (sourceWidth && sourceHeight) {
    params.set("h", String(Math.round((sourceHeight * targetWidth) / sourceWidth)));
  }
  params.set("w", String(targetWidth));
  params.set("q", String(quality ?? DEFAULT_QUALITY));
  params.set("auto", "format");

  return url.toString();
}
