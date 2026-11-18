import { homeTagline } from "~/content/site";
import { ogSize, renderOgImage } from "~/lib/og-image";

export const alt = "Martin Bartolo, fullstack engineer from Malta";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOgImage({ title: "Martin Bartolo", subtitle: homeTagline });
}
