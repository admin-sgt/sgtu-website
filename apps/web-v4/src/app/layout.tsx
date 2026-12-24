import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://sgtuniversity.ac.in"),
  title: `${site.name}, Gurugram | NAAC A+ Multidisciplinary University`,
  description: site.description,
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: "#0063a8" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
