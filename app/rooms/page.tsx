import type { Metadata } from "next";
import { RoomsView } from "@/components/RoomsView";

export const metadata: Metadata = {
  title: "Rooms & Monthly Rent",
  description:
    "Shri Sarva Boys & Girls PG monthly rent in Siddaganga Badavane, Tumakuru: Triple sharing ₹5,000–₹8,000, Double sharing ₹6,000–₹10,000, Single sharing ₹9,000–₹12,000. Deposit ₹2,000. Food/mess available.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return <RoomsView />;
}
