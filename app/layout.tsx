import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://onemind.life"),
  title: "OneMind — Get a real group decision in minutes, not meetings",
  description:
    "OneMind runs anonymous, structured rounds where every voice counts equally and a clear answer emerges automatically — without endless meetings, surveys that go nowhere, or steamrolled team members.",
  openGraph: {
    title: "OneMind — Get a real group decision in minutes, not meetings",
    description:
      "Anonymous, structured group decisions. Free. No account required.",
    url: "https://onemind.life",
    siteName: "OneMind",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OneMind — Get a real group decision in minutes, not meetings",
    description:
      "Anonymous, structured group decisions. Free. No account required.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0fb8a3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
