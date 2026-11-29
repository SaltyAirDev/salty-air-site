import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt =
  "Salty Air — marketing and SEO for trades and local service businesses";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return ogCard({
    eyebrow: "Marketing & SEO",
    line1: "The best shop in town,",
    line2: "where people look.",
  });
}
