import { site } from "@/data/site";

// Lets phones "Add to Home screen" with the right name, colours and icon.
export const dynamic = "force-static";

export default function manifest() {
  return {
    name: site.fullName,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#212121",
    theme_color: "#212121",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
