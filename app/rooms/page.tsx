import type { Metadata } from "next";
import { RoomsView } from "@/components/RoomsView";

export const metadata: Metadata = {
  title: "Rooms & Monthly Rent",
  description:
    "Shri Sarva Ladies PG monthly rent starting from ₹6,000/month near Tumkur University. AC rooms with attached bathrooms. Confirm sharing options and deposit on call.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return <RoomsView />;
}
