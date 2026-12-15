import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

export const alt = "Timothy Showroom — Knowledge. Tools. Skills. All in One Place.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Digital Showroom", title: "Knowledge. Tools. Skills. All in One Place." });
}
