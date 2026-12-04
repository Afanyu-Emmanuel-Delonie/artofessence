import type { Metadata } from "next";
import "./globals.css";

import { fontSerif, fontSans } from "@/lib/fonts";
import { ShopProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { SideDrawer } from "@/components/shared/SideDrawer";

export const metadata: Metadata = {
  title: "Art of Essence",
  description: "Premium fragrances, curated for you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontSerif.variable} ${fontSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ShopProvider>
          <AnnouncementBar />
          <SmoothScroll>
            <Header />
            {children}
            <Footer />
          </SmoothScroll>
          <SideDrawer />
        </ShopProvider>
      </body>
    </html>
  );
}
