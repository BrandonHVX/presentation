import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { study } from "@/lib/study";
import { SiteHero } from "@/components/SiteHero";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: { default: study.title, template: `%s | ${study.title}` },
  description: study.lede,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <SiteHero />
        {children}
      </body>
    </html>
  );
}
