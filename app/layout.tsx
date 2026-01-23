import type { Metadata } from "next";
// Using a system font stack for the retro feel, or stick to a basic one.
// Let's use a standard mono or easy-to-read font, but for 'ticketsEasy' maybe Space Grotesk via Google Fonts if available,
// otherwise just standard sans-serif but customized in globals.
import { Space_Mono } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "ticketsEasy",
  description: "Simple, brutalist ticket management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body
        className={`${spaceMono.className} min-h-screen antialiased bg-[#fdfbf7] text-black`}
      >
        {children}
      </body>
    </html>
  );
}
