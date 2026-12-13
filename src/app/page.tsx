
import type { Metadata } from "next";

import Hero from "@/components/Hero/Hero";
import BestSellingProducts from "@/components/BestSellingProducts/BestSellingProducts";
import WhyTajSport from "@/components/WhyTajSport/WhyTajSport";
import AboutPreview from "@/components/AboutPreview/AboutPreview";
import Gallery from "@/components/Gallery/Gallery";
import Blog from "@/components/Blog/Blog";
import ContactCTA from "@/components/ContactCTA/ContactCTA";

export const metadata: Metadata = {
  title: "تاج اسپرت | تولیدکننده میز فوتبال‌دستی و پینگ‌پنگ",
  description:
    "تاج اسپرت تولیدکننده انواع میز فوتبال‌دستی، میز پینگ‌پنگ، ایرهاکی و بیلیارد در ایران است. مشاهده محصولات، بررسی مشخصات و ارتباط با تولیدکننده.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "تاج اسپرت | تولیدکننده تجهیزات ورزشی",
    description:
      "تولید تخصصی میز فوتبال‌دستی، میز پینگ‌پنگ، ایرهاکی و بیلیارد؛ مشاهده محصولات و آشنایی با مجموعه تولیدی تاج اسپرت.",
    url: "/",
    type: "website",
    locale: "fa_IR",
    siteName: "تاج اسپرت",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <BestSellingProducts />
      <WhyTajSport />
      <AboutPreview />
      <Gallery />
      <Blog />
      <ContactCTA />
    </main>
  );
}
