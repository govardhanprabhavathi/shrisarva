import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Contact & Book a Visit",
  description:
    "Book a visit or enquire about room availability at Shri Sarva Boys & Girls PG, opposite Tumkur University. Call 08460204891 or message on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactView />;
}
