import { pageMetadata } from "@/data/seo";
import { Salon } from "@/components/salon";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return <Salon page="about" />;
}
