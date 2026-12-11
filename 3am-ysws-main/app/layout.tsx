import "./tokens.css";
import "./base.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { augie, readex } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://hackmalayas.hackclub.com"),
  title: {
    default: "Hackmalayas",
    template: "%s · Hackmalayas",
  },
  description:
    "Sip hot chocolate, build snow & nature themed software or gamedev projects for 45 hours, and earn a ticket to Hack Club's first hackathon in the Himalayas.",
  icons: {
    icon: "/assets/peak-badge.png",
  },
  openGraph: {
    title: "Hackmalayas",
    description:
      "Sip hot chocolate, build snow & nature themed software or gamedev projects for 45 hours, and earn a ticket to Hack Club's first hackathon in the Himalayas.",
    siteName: "Hackmalayas",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf4e8",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${readex.variable} ${augie.variable}`}>
      <body>{children}</body>
    </html>
  );
}
