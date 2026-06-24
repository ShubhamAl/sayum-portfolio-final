import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sayum Dey (Sayum Samir Dey) — Game Developer & World Builder",
  description:
    "Official portfolio of Sayum Dey (Sayum Samir Dey), a Game Developer specializing in Unity, horror, and casual games. Creator of POSTED, Hokaga, and Udaan.",
  keywords: ["Sayum Dey", "Sayum Samir Dey", "Game Developer", "Unity Developer", "Portfolio", "POSTED", "Hokaga", "Udaan", "Indie Game Developer", "Kolkata"],
  authors: [{ name: "Sayum Dey" }],
  openGraph: {
    title: "Sayum Dey (Sayum Samir Dey) — Game Developer",
    description: "Official portfolio of Sayum Dey (Sayum Samir Dey). Game Developer & World Builder. Projects: Udaan, Hokaga, POSTED.",
    url: "https://sayum-portfolio-final.vercel.app",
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
      <body className="min-h-full">{children}</body>
    </html>
  );
}
