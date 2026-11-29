import type { Metadata } from "next";
import { GalleryView } from "@/components/GalleryView";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Property preview and gallery for Shri Sarva Ladies PG, 2nd Floor Hashtag Cafe building, opposite Tumkur University, BH Road.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return <GalleryView />;
}
