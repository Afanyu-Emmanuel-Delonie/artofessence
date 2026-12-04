import type { Metadata, Viewport } from "next";
import "./globals.css";

import { fontSerif, fontSans } from "@/lib/fonts";
import { ShopProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { SideDrawer } from "@/components/shared/SideDrawer";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageLoader } from "@/components/shared/PageLoader";

export const metadata: Metadata = {
  title: "Art of Essence",
  description: "Rwanda's niche fragrance boutique. Rare ingredients, timeless compositions, crafted for those who seek the extraordinary.",
  metadataBase: new URL("https://artofessence.rw"),
  openGraph: {
    title: "Art of Essence",
    description: "Rwanda's niche fragrance boutique. Rare ingredients, timeless compositions, crafted for those who seek the extraordinary.",
    url: "https://artofessence.rw",
    siteName: "Art of Essence",
    images: [
      {
        url: "/images/og/share.jpg",
        width: 1200,
        height: 630,
        alt: "Art of Essence — Rare Scent, Kigali",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Art of Essence",
    description: "Rwanda's niche fragrance boutique. Rare ingredients, timeless compositions, crafted for those who seek the extraordinary.",
    images: ["/images/og/share.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0E0B09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontSerif.variable} ${fontSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <PageLoader />
        <ShopProvider>
          <AnnouncementBar />
          <SmoothScroll>
            <Header />
            {children}
            <Footer />
          </SmoothScroll>
          <SideDrawer />
          <BackToTop />
        </ShopProvider>
      </body>
    </html>
  );
}
