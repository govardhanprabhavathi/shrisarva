import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Shri Sarva Boys & Girls PG | Hostel Opposite Tumkur University",
  description:
    "Safe, comfortable, and affordable Boys & Girls PG opposite Tumkur University in Siddaganga Badavane, Tumakuru. 4.9/5 rated on Google & Justdial. AC rooms, 24×7 CCTV, 24-hr hot water, and mess facility. Rent ₹5,000–₹12,000/month.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeView />;
}
