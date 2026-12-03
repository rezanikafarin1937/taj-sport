
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GalleryCard from "@/components/GalleryCard/GalleryCard";
import gallery from "../../../public/database/gallery.json";
import styles from "./gallery.module.scss";

export const metadata: Metadata = {
  title: "گالری تصاویر تاج اسپرت | محصولات و تجهیزات ورزشی",
  description:
    "در گالری تصاویر تاج اسپرت، نمونه محصولات فوتبال‌دستی، میزهای تنیس روی میز و تصاویر مرتبط با تولید تجهیزات ورزشی را مشاهده کنید.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "گالری تصاویر تاج اسپرت",
    description:
      "تصاویر محصولات، تجهیزات ورزشی و فرآیند تولید تاج اسپرت.",
    type: "website",
  },
};

const GalleryPage = () => {
  return (
    <main className={styles.galleryPage}>
      <section className={styles.hero} aria-labelledby="gallery-title">
        <div className={styles.container}>
          <div className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">گالری تصاویر</span>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>TAJ SPORT GALLERY</span>

            <h1 id="gallery-title">
              گالری تصاویر <span>تاج اسپرت</span>
            </h1>

            <p>
              در این بخش می‌توانید تصاویر محصولات، میزهای
              فوتبال‌دستی، تنیس روی میز و تجهیزات ورزشی تاج اسپرت
              را مشاهده کنید و با بخشی از محصولات و فعالیت‌های
              مجموعه آشنا شوید.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection} aria-labelledby="gallery-list-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>OUR GALLERY</span>
              <h2 id="gallery-list-title">نگاهی به محصولات و فعالیت‌های ما</h2>
            </div>

            <p>
              تصاویر محصولات و بخش‌های مختلف فعالیت تاج اسپرت
              را در این مجموعه مشاهده کنید.
            </p>
          </div>

          <div className={styles.galleryList}>
            {gallery.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contactSection} aria-labelledby="contact-title">
        <div className={styles.container}>
          <div className={styles.contactContent}>
            <span>TAJ SPORT</span>

            <h2 id="contact-title">
              برای آشنایی بیشتر با محصولات تاج اسپرت
              با ما در ارتباط باشید
            </h2>

            <p>
              برای دریافت اطلاعات محصولات و مشاوره با ما تماس بگیرید.
            </p>
          </div>

          <Link href="/contact" className={styles.contactButton}>
            ارتباط با تاج اسپرت
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default GalleryPage;
