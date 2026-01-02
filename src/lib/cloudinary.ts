import { getCldImageUrl } from "next-cloudinary";

/**
 * Helper to generate Cloudinary URLs with default optimizations.
 * @param src The public ID of the Cloudinary asset.
 * @param width The desired width for responsive sizing.
 * @returns The optimized Cloudinary URL.
 */
export function getOptimizedImageUrl(src: string, width: number = 1200) {
    return getCldImageUrl({
        src,
        width,
        format: "auto",
        quality: "auto",
        dpr: "auto",
    });
}
