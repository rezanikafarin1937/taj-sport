
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductCard from "@/components/ProductCard/ProductCard";
import { getProducts, type Product } from "@/lib/products";
import styles from "./products.module.scss";


export const metadata: Metadata = {
  title: "خرید میز فوتبال‌دستی و میز پینگ‌پنگ | محصولات تاج اسپرت",
  description:
    "معرفی انواع میز فوتبال‌دستی و میز پینگ‌پنگ تاج اسپرت؛ مشخصات محصولات را بررسی کنید و برای خرید به فروشگاه رسمی تاج اسپرت مراجعه کنید.",

  alternates: {
    canonical: "/products/",
  },

  openGraph: {
    title: "خرید میز فوتبال‌دستی و پینگ‌پنگ | تاج اسپرت",
    description:
      "مشاهده محصولات تاج اسپرت، بررسی انواع میز فوتبال‌دستی و میز پینگ‌پنگ و مراجعه به فروشگاه رسمی برای ثبت سفارش.",
    url: "/products/",
    type: "website",
    locale: "fa_IR",
    siteName: "تاج اسپرت",
  },
};


const ProductsPage = async () => {
  let products: Product[] = [];
  let hasError = false;

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Products Page Error:", error);
    hasError = true;
  }

  return (
    <main className={styles.productsPage}>
      <section className={styles.hero} aria-labelledby="products-title">
        <div className={styles.container}>
          <div className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">محصولات</span>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>TAJ SPORT PRODUCTS</span>

            <h1 id="products-title">
              محصولات <span>تاج اسپرت</span>
            </h1>

            <p>
              مجموعه‌ای از تجهیزات ورزشی تاج اسپرت شامل میزهای
              فوتبال‌دستی و تنیس روی میز؛ برای آشنایی با محصولات
              و دریافت اطلاعات بیشتر، مدل‌های مختلف را مشاهده کنید.
            </p>

            <Link href="/contact" className={styles.heroButton}>
              مشاوره و دریافت اطلاعات
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>OUR COLLECTION</span>
              <h2 id="catalog-title">معرفی محصولات</h2>
            </div>

            <p>
              محصولات ورزشی تاج اسپرت را بررسی کنید و برای انتخاب
              مناسب، از مشاوره ما کمک بگیرید.
            </p>
          </div>

          {hasError ? (
            <p role="alert">
              دریافت اطلاعات محصولات با مشکل مواجه شد.
              لطفاً کمی بعد دوباره تلاش کنید.
            </p>
          ) : products.length > 0 ? (
            <div className={styles.productList}>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p>
              در حال حاضر محصولی برای نمایش وجود ندارد.
            </p>
          )}
        </div>
      </section>

      <section className={styles.contactSection} aria-labelledby="contact-title">
        <div className={styles.container}>
          <div className={styles.contactContent}>
            <span>TAJ SPORT</span>

            <h2 id="contact-title">
              برای انتخاب محصول مناسب، با ما در ارتباط باشید
            </h2>

            <p>
              برای دریافت اطلاعات بیشتر درباره محصولات و شرایط
              همکاری، با تاج اسپرت تماس بگیرید.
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

export default ProductsPage;
