import type { Metadata } from "next";
import { LocationView } from "@/components/LocationView";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Find Shri Sarva Ladies PG opposite Tumkur University on 3rd Cross, BH Road / S S Circle, Ashok Nagar, Tumkur. Plus Code: 84P9+87 Tumkur.",
  alternates: { canonical: "/location" },
};

export default function LocationPage() {
  return <LocationView />;
}
