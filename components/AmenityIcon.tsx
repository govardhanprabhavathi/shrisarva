import {
  Bath,
  Bus,
  Cctv,
  Flame,
  IndianRupee,
  Snowflake,
  WashingMachine,
  Wifi,
} from "lucide-react";
import type { AmenityItem } from "@/lib/site";

export function AmenityIcon({
  name,
  className = "h-[18px] w-[18px]",
}: {
  name: AmenityItem["icon"];
  className?: string;
}) {
  const props = { className, strokeWidth: 1.5, "aria-hidden": true as const };
  switch (name) {
    case "snowflake":
      return <Snowflake {...props} />;
    case "flame":
      return <Flame {...props} />;
    case "indian-rupee":
      return <IndianRupee {...props} />;
    case "wifi":
      return <Wifi {...props} />;
    case "bus":
      return <Bus {...props} />;
    case "bath":
      return <Bath {...props} />;
    case "washing-machine":
      return <WashingMachine {...props} />;
    case "cctv":
      return <Cctv {...props} />;
  }
}
