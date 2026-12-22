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
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Webcraft Studio | Web Design & Development",
    template: "%s | Webcraft Studio",
  },
  description:
    "Webcraft Studio creates modern business websites, e-commerce experiences and practical digital solutions. Based in Dubai, UAE.",
  applicationName: "Webcraft Studio",
  keywords: [
    "Web Design Dubai",
    "Website Development Dubai",
    "Business Websites",
    "E-commerce Development",
    "Next.js Development",
    "Web Applications",
  ],
  openGraph: {
    title: "Webcraft Studio | Web Design & Development",
    description:
      "Thoughtful design. Useful technology. Digital experiences built around real business needs.",
    siteName: "Webcraft Studio",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webcraft Studio | Web Design & Development",
    description:
      "Modern websites, e-commerce experiences and digital solutions for businesses.",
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
