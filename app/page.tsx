import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Shri Sarva Ladies PG | Girls' Hostel Opposite Tumkur University",
  description:
    "Safe, comfortable, and affordable women's PG opposite Tumkur University on BH Road, Tumkur. 4.9★ rated on Google & Justdial. AC rooms, 24×7 CCTV, 24-hr hot water. Starting ₹6,000/month.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeView />;
}
