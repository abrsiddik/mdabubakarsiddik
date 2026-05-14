import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "@/styles/globals.css";
import { site } from "@/lib/site";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://absiddik.dev"),
  title: {
    default: `${site.name} — Creative Frontend Developer`,
    template: `%s — ${site.name}`,
  },
  description: site.tagline,
  openGraph: {
    title: `${site.name} — Creative Frontend Developer`,
    description: site.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050810",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${dmSans.variable} min-h-dvh bg-abyss font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
