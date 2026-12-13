
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import GalleryCard from "@/components/GalleryCard/GalleryCard";
import { getProducts } from "@/lib/products";

import styles from "./gallery.module.scss";

export const revalidate = 300;


export const metadata: Metadata = {
  title: "گالری تصاویر تاج اسپرت | عکس میز فوتبال‌دستی و پینگ‌پنگ",
  description:
    "مشاهده تصاویر محصولات تاج اسپرت؛ انواع میز فوتبال‌دستی، میز پینگ‌پنگ، ایرهاکی و بیلیارد. با محصولات و تجهیزات ورزشی تولیدی تاج اسپرت آشنا شوید.",
  alternates: {
    canonical: "/gallery/",
  },
  openGraph: {
    title: "گالری تصاویر | محصولات تاج اسپرت",
    description:
      "مجموعه تصاویر میزهای فوتبال‌دستی، پینگ‌پنگ، ایرهاکی و سایر تجهیزات ورزشی تاج اسپرت.",
    url: "/gallery/",
    type: "website",
    locale: "fa_IR",
    siteName: "تاج اسپرت",
  },
};

const GalleryPage = async () => {
  const products = await getProducts();

  const gallery = products.flatMap((product) =>
    (product.images || [])
      .filter((image) => image.src)
      .map((image) => ({
        id: product.id,
        slug: product.slug,
        title: product.name,
        category:
          product.categories?.[0]?.name || "تجهیزات ورزشی",
        image: image.src,
        alt: image.alt || product.name,
      })),
  );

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
              را مشاهده کنید و با بخشی از محصولات مجموعه آشنا شوید.
            </p>
          </div>
        </div>
      </section>

      <section
        className={styles.gallerySection}
        aria-labelledby="gallery-list-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>OUR GALLERY</span>
              <h2 id="gallery-list-title">
                نگاهی به محصولات و فعالیت‌های ما
              </h2>
            </div>

            <p>
              تصاویر محصولات و بخش‌های مختلف فعالیت تاج اسپرت
              را در این مجموعه مشاهده کنید.
            </p>
          </div>

          <div className={styles.galleryList}>
            {gallery.map((item,index) => (
              <GalleryCard key={index} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.contactSection}
        aria-labelledby="contact-title"
      >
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
