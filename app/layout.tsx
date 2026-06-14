import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wrove.dev"),
  title: {
    default: "Wrove — Learning is invisible. Work is proof.",
    template: "%s | Wrove",
  },
  description:
    "Turn courses, tutorials, and documentation into real projects and public proof of your skills.",
  keywords: [
    "proof of work",
    "developer portfolio",
    "learning projects",
    "skill verification",
    "career portfolio",
  ],
  openGraph: {
    title: "Wrove — Learning is invisible. Work is proof.",
    description:
      "Turn everything you learn into projects recruiters can actually evaluate.",
    type: "website",
    siteName: "Wrove",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wrove — Learning is invisible. Work is proof.",
    description:
      "Turn everything you learn into projects recruiters can actually evaluate.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrument.variable} ${plexMono.variable} dark`}
    >
      <body>{children}</body>
    </html>
  );
}
