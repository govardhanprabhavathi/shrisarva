import type { Metadata } from "next";
import { AmenitiesView } from "@/components/AmenitiesView";

export const metadata: Metadata = {
  title: "Amenities & Women's Safety",
  description:
    "Verified facilities at Shri Sarva Ladies PG: AC rooms, 24-hour hot water, attached bathrooms, 24×7 CCTV security, free Wi-Fi, free washing machine, and proximity to public transport.",
  alternates: { canonical: "/amenities" },
};

export default function AmenitiesPage() {
  return <AmenitiesView />;
}
