import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

import type { Metadata } from "next";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";

import "./globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL("https://rezanikafarin1937.github.io/taj-sport/"),

  title: {
    default: "تاج اسپرت | تولیدکننده تجهیزات ورزشی",
    template: "%s | تاج اسپرت",
  },

  verification: {
    google: "3Wo2OvzFow9ib7zjKqyDDJUDk579tbf4wvMUnEf9-D0",
  },

  description:
    "تاج اسپرت تولیدکننده میزهای فوتبال‌دستی، پینگ‌پنگ، ایرهاکی و بیلیارد است. با محصولات و تجهیزات ورزشی تاج اسپرت آشنا شوید.",

  applicationName: "تاج اسپرت",

  keywords: [
    "تاج اسپرت",
    "تولید میز فوتبال دستی",
    "تولید میز پینگ پنگ",
    "تولید میز ایرهاکی",
    "تولید میز بیلیارد",
    "تجهیزات ورزشی",
  ],

  openGraph: {
    title: "تاج اسپرت | تولیدکننده تجهیزات ورزشی",
    description:
      "تولید انواع میز فوتبال‌دستی، پینگ‌پنگ، ایرهاکی و بیلیارد در تاج اسپرت.",
    siteName: "تاج اسپرت",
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
