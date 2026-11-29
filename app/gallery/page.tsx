import type { Metadata } from "next";
import { GalleryView } from "@/components/GalleryView";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Property gallery for Shri Sarva Boys & Girls PG, 2nd Floor Hashtag Cafe building, Siddaganga Badavane, opposite Tumkur University, BH Road.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return <GalleryView />;
}
