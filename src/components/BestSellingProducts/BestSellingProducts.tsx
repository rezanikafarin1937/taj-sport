
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Products from "@/components/Products/Products";
import { getProducts, type Product } from "@/lib/products";
import ProductSlider from "./ProductSlider";

import styles from "./bestSellingProducts.module.scss";

const BestSellingProducts = async () => {
  let products: Product[] = [];

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }

  if (!products || products.length === 0) {
    return <Products />;
  }

  return (
    <section
      className={styles.bestSelling}
      aria-labelledby="best-selling-title"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              TAJ SPORT COLLECTION
            </span>

            <h2 id="best-selling-title">
              محصولات <span>پرفروش</span>
            </h2>

            <p>
              با انواع میز فوتبال‌دستی، میز پینگ‌پنگ و دیگر
              تجهیزات ورزشی تاج اسپرت آشنا شوید؛ محصولاتی
              برای تجربه بهتر بازی و رقابت.
            </p>
          </div>

          <Link href="/products/" className={styles.viewAll}>
            مشاهده همه محصولات
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.sliderWrapper}>
          <ProductSlider products={products} />
        </div>
      </div>
    </section>
  );
};

export default BestSellingProducts;

