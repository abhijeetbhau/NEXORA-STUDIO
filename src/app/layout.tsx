import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/ui/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nexorastudio.com"),
  title: {
    default: "NEXORA STUDIO — Digital, Content, Production & Experiences",
    template: "%s | NEXORA STUDIO",
  },
  description: "NEXORA STUDIO creates digital experiences, visual content, professional production and events.",
  keywords: [
    "creative studio",
    "video production",
    "web development",
    "commercial photography",
    "event management",
    "video editing",
    "branding",
    "digital agency",
    "reels production",
  ],
  authors: [{ name: "NEXORA STUDIO" }],
  creator: "NEXORA STUDIO",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/branding/nexora-monogram.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexorastudio.com",
    siteName: "NEXORA STUDIO",
    title: "NEXORA STUDIO — Digital, Content, Production & Experiences",
    description: "WE MAKE IDEAS VISIBLE. Digital experiences, visual stories and real-world experiences built under one studio.",
    images: [
      {
        url: "/branding/nexora-brand.webp",
        width: 1000,
        height: 1000,
        alt: "NEXORA STUDIO — We Make Ideas Visible",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA STUDIO — Digital, Content, Production & Experiences",
    description: "WE MAKE IDEAS VISIBLE. Digital experiences, visual stories and real-world experiences built under one studio.",
    images: ["/branding/nexora-brand.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "NEXORA STUDIO",
  description: "NEXORA STUDIO creates digital experiences, visual content, professional production and events.",
  url: "https://nexorastudio.com",
  logo: "https://nexorastudio.com/branding/nexora-brand.webp",
  slogan: "WE MAKE IDEAS VISIBLE.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: [
    "https://instagram.com",
    "https://youtube.com",
    "https://linkedin.com",
  ],
  offers: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Website Development & Digital Engineering",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Cinema Video Production & Editing",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Commercial Photography",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Event Coordination & Activations",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#faf8f4] text-[#141519] font-sans antialiased min-h-screen flex flex-col selection:bg-[#1d4ed8] selection:text-white">
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
