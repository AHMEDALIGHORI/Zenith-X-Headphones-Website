import type { Metadata, Viewport } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Zenith X | Pure Sound",
  description: "Experience audio perfection with Zenith X premium AI-powered headphones. Precision engineering meets titanium drivers for unparalleled sound quality.",
  keywords: ["headphones", "audio", "premium", "titanium drivers", "Zenith X", "noise cancellation", "AI", "wireless"],
  authors: [{ name: "Zenith Audio" }],
  openGraph: {
    title: "Zenith X | Pure Sound",
    description: "Experience audio perfection with Zenith X premium AI-powered headphones.",
    type: "website",
    siteName: "Zenith Audio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenith X | Pure Sound",
    description: "Experience audio perfection with Zenith X premium AI-powered headphones.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased md:cursor-none">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
