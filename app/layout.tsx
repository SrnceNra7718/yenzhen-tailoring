import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ConversionActions } from "@/components/conversion-actions";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yenzhen-tailoring.vercel.app"),
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  title: {
    default:
      "Yenzhen Tailoring | Custom Basketball Uniforms & Sublimation Philippines",
    template: "%s | YENZHEN TAILORING",
  },
  description:
    "Looking for custom basketball jerseys, volleyball uniforms, sublimation sportswear, and team packages in the Philippines? Request a quotation from Yenzhen Tailoring.",
  keywords: [
    "custom basketball jerseys",
    "sublimation sportswear",
    "custom athletic wear",
    "basketball uniforms",
    "sportswear manufacturer",
    "custom hoodie printing",
    "team uniforms",
  ],
  authors: [{ name: "YenZhen Tailoring" }],
  creator: "YenZhen Tailoring",
  publisher: "YenZhen Tailoring",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yenzhen-tailoring.vercel.app",
    title:
      "Yenzhen Tailoring | Custom Basketball Uniforms & Sublimation Philippines",
    description:
      "Premium custom sublimation sportswear – basketball jerseys, shorts, hoodies, and more. Quality you can feel, style you can see.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "YenZhen Tailoring - Premium Custom Sportswear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YENZHEN TAILORING | Premium Custom Sportswear",
    description:
      "Premium custom sublimation sportswear – basketball jerseys, shorts, hoodies, and more.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://yenzhen-tailoring.vercel.app",
  },
};

export const viewport: Viewport = {
  themeColor: "#e4a31c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta
          name="google-site-verification"
          content="uPh6m1Ga-x4ihr9btRQjfsVvir3KUKTCA3u4MJstUco"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://yenzhen-tailoring.vercel.app/#organization",
                  name: "Yenzhen Tailoring",
                  url: "https://yenzhen-tailoring.vercel.app",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://yenzhen-tailoring.vercel.app/android-chrome-512x512.png",
                    width: 512,
                    height: 512,
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://yenzhen-tailoring.vercel.app/#website",
                  url: "https://yenzhen-tailoring.vercel.app",
                  name: "Yenzhen Tailoring",
                  publisher: {
                    "@id": "https://yenzhen-tailoring.vercel.app/#organization",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={cn(
          inter.variable,
          displayFont.variable,
          "font-sans antialiased bg-background"
        )}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ConversionActions />
      </body>
    </html>
  );
}
