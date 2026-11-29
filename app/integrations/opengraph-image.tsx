import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt =
  "Salty Air — AI back office and software integration for trades and home services";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return ogCard({
    eyebrow: "AI back office",
    line1: "Calls answered.",
    line2: "Follow-up sent.",
  });
}
