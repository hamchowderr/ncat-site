import { SHARE_CARDS, shareImage, shareSize } from "@/lib/shareCard";

export const alt = "takewon pricing: Read the code. Run it on your own computer.";
export const size = shareSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage(SHARE_CARDS.pricing);
}
