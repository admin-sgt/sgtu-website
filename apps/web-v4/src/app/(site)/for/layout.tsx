import type { ReactNode } from "react";
import "@/styles/journey.css";

/** The Info for journeys (/for/*) share one global sheet: styles/journey.css. */
export default function JourneyLayout({ children }: { children: ReactNode }) {
  return children;
}
