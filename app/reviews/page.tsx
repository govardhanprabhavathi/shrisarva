import type { Metadata } from "next";
import { ReviewsView } from "@/components/ReviewsView";

export const metadata: Metadata = {
  title: "Guest Reviews & 4.9★ Rating",
  description:
    "Read Google reviews for Shri Sarva Boys & Girls PG in Tumakuru. 4.9/5 rated across 34 Google reviews and 12 Justdial ratings for homely environment, safety, AC rooms, and tasty food.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return <ReviewsView />;
}
