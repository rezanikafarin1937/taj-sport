import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

import type { Metadata } from "next";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";

import "./globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL("https://taj-sport.ir"),

  title: {
    default: "تاج اسپرت | تولیدکننده تجهیزات ورزشی",
    template: "%s | تاج اسپرت",
  },

  description:
    "تاج اسپرت، تولیدکننده تخصصی میز فوتبال‌دستی و میز پینگ‌پنگ با کیفیت و استاندارد حرفه‌ای.",

  applicationName: "تاج اسپرت",

  keywords: [
    "تاج اسپرت",
    "تولید میز فوتبال دستی",
    "تولید میز پینگ پنگ",
    "تجهیزات ورزشی",
  ],

  openGraph: {
    title: "تاج اسپرت | تولیدکننده تجهیزات ورزشی",
    description: "تولید تخصصی میز فوتبال‌دستی و میز پینگ‌پنگ",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        {children}
        <Footer />
        <div className="space-for-mobile-state"></div>
      </body>
    </html>
  );
}
