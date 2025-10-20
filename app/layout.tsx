import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edge-TTS: Audiobook & Podcast Studio",
  description: "Premium TTS audiobook and podcast generation platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
