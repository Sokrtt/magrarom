import { pageMetadata } from "@/data/seo";
import { Salon } from "@/components/salon";

export const metadata = pageMetadata("/contacts");

export default function ContactsPage() {
  return <Salon page="contacts" />;
}
