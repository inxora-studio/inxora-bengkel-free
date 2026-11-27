import { ScrollMotion } from "@/components/layout/scroll-motion";
import type { ReactNode } from "react";
import { siteMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { Header, Footer } from "@/components/layout/Shell";
import "./globals.css";
import "./fieldbook.css";
export const metadata = siteMetadata;
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.locale}>
      <body>
        <Header />
        {children}
        <ScrollMotion />
        <Footer />
      </body>
    </html>
  );
}
