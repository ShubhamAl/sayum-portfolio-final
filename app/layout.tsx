import type { Metadata } from "next";
import { Nothing_You_Could_Do } from "next/font/google";
import "./globals.css";

const scrawlFont = Nothing_You_Could_Do({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-scrawl",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sayumdey.vercel.app"),
  title: "Sayum Dey (Sayum Samir Dey) — Game Developer & World Builder",
  description:
    "Official portfolio of Sayum Dey (Sayum Samir Dey), a Game Developer specializing in Unity, horror, and casual games. Creator of POSTED, Hokaga, and Udaan.",
  keywords: ["Sayum Dey", "Sayum Samir Dey", "Game Developer", "Unity Developer", "Portfolio", "POSTED", "Hokaga", "Udaan", "Indie Game Developer", "Kolkata"],
  authors: [{ name: "Sayum Dey" }],
  robots: "index, follow",
  openGraph: {
    title: "Sayum Dey (Sayum Samir Dey) — Game Developer",
    description: "Official portfolio of Sayum Dey (Sayum Samir Dey). Game Developer & World Builder. Projects: Udaan, Hokaga, POSTED.",
    url: "https://sayumdey.vercel.app",
    siteName: "Sayum Dey Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`min-h-full ${scrawlFont.variable}`}>{children}</body>
    </html>
  );
}
