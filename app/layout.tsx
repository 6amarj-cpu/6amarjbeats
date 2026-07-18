import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { FunnelProvider } from "@/components/FunnelProvider";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "6amarj — Custom Music Production",
  description:
    "Custom beats, songwriting, and full production for artists ready to level up. Trap, drill, R&B, pop, afrobeat, dancehall. Book a free discovery call.",
  openGraph: {
    title: "6amarj — Custom Music Production",
    description:
      "Custom production for artists ready to level up. Book a free discovery call.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <FunnelProvider>{children}</FunnelProvider>
      </body>
    </html>
  );
}
