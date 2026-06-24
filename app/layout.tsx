import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sayum Dey — The Chronicle",
  description:
    "Sayum Dey — Game Developer. A cinematic chronicle of worlds built in code. Projects: Udaan, Hokaga, POSTED.",
  openGraph: {
    title: "Sayum Dey — The Chronicle",
    description: "Game Developer. World Builder. Projects: Udaan, Hokaga, POSTED.",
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
