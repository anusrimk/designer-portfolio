import type { Metadata } from "next";
import localFont from "next/font/local";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import { cursorPreferenceScript } from "@/lib/cursor-preference";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// The font files live in the project so builds don't depend on Google Fonts,
// which has failed a deploy before. They cover Latin characters only.
const playfair = localFont({
  variable: "--font-playfair",
  src: [
    { path: "../assets/fonts/PlayfairDisplay-Variable.woff2", weight: "400 700", style: "normal" },
    { path: "../assets/fonts/PlayfairDisplay-Italic-Variable.woff2", weight: "400 700", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

const outfit = localFont({
  variable: "--font-inter",
  src: "../assets/fonts/Outfit-Variable.woff2",
  weight: "300 800",
});

export const metadata: Metadata = {
  title: "Anusri Karmokar — UX Strategist & Product Designer",
  description:
    "Portfolio of Anusri Karmokar — UX Strategist and Product Designer based in Mumbai.",
  // Shown above the title on Discord, Slack and other link previews.
  // No title/description here, so each page keeps its own og:title.
  openGraph: { siteName: "Anusri Karmokar", type: "website" },
  // Large preview on X; the image itself comes from app/opengraph-image.tsx
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline script sets data-theme and data-cursor on <html> before React hydrates
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${cursorPreferenceScript}` }} />
        <CustomCursor />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
