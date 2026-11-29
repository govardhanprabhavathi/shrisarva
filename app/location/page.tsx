import type { Metadata } from "next";
import { LocationView } from "@/components/LocationView";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Find Shri Sarva Boys & Girls PG opposite Tumkur University in Siddaganga Badavane, 3rd Cross, BH Road / S S Circle, Tumakuru. Gate entry until 10:00 PM. Plus Code: 84P9+87 Tumkur.",
  alternates: { canonical: "/location" },
};

export default function LocationPage() {
  return <LocationView />;
}
