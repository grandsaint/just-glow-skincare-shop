import { PLACEHOLDER_IMAGE } from "./types";

// These endpoints belong to the original image host, not an external storefront.
// Keep local /images files relative so Vite's public directory remains portable.
export const IMAGE_HOST = "https://just-glow-skincare-shop.lovable.app";

export function resolveImageUrl(image: string | null | undefined): string {
  if (!image) return PLACEHOLDER_IMAGE;
  if (image.startsWith("/__l5e/assets-v1/") || image.startsWith("/api/public/images/")) {
    return `${IMAGE_HOST}${image}`;
  }
  return image;
}