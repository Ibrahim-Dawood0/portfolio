import { createHeroSocialImage } from "@/lib/og/createHeroSocialImage";

export const alt =
  "Ibrahim Dawood · Software Engineer — Mobile, Desktop POS & Hybrid AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createHeroSocialImage();
}
