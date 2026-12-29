import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HEXODES | Digital Experiences. Built to Perform.",
    template: "%s | HEXODES",
  },
  description:
    "HEXODES is a digital studio based in Dubai, UAE, creating high-performance business websites, e-commerce experiences and intelligent digital solutions.",
  applicationName: "HEXODES",
  keywords: [
    "HEXODES",
    "Web Design Dubai",
    "Website Development Dubai",
    "Business Website Design",
    "E-commerce Development",
    "Next.js Development",
    "Custom Web Development",
    "Digital Studio Dubai",
  ],
  openGraph: {
    title: "HEXODES | Digital Experiences. Built to Perform.",
    description:
      "Creative thinking meets intelligent technology. HEXODES builds digital experiences designed to perform.",
    siteName: "HEXODES",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HEXODES | Digital Experiences. Built to Perform.",
    description:
      "High-performance websites, e-commerce experiences and digital solutions for modern businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
