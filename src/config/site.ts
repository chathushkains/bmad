export const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://chadnext.moinulmoin.com";

export const siteConfig = (locale: string = "en") => ({
  name: "wearcolony",
  url: siteUrl + "/" + locale,
  ogImage: `${siteUrl}/${locale}/opengraph-image`,
  description: "Next-gen immersive shopping experience. Swipe-to-Cop.",
  links: {
    twitter: "https://twitter.com/wearcolony",
    github: "https://github.com/chathushkadasunperera/clothing-store",
  },
});

export type SiteConfig = typeof siteConfig;
