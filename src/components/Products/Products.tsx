import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { publicPath } from "@/utils/path";
import styles from "./products.module.scss";

const products = [
  {
    id: 1,
    title: "میز فوتبال‌دستی",
    englishTitle: "FOOSBALL TABLE",
    description:
      "تولید انواع میزهای فوتبال‌دستی با طراحی استاندارد، ساختار مستحکم و کیفیت مناسب برای استفاده حرفه‌ای و تفریحی.",
    image: "/images/products/foosball.webp",
    alt: "میز حرفه‌ای فوتبال‌دستی تاج اسپرت",
  },
  {
    id: 2,
    title: "میز تنیس روی میز",
    englishTitle: "TABLE TENNIS",
    description:
      "طراحی و تولید میزهای تنیس روی میز با سطح بازی استاندارد و ساختار مقاوم برای باشگاه‌ها و محیط‌های ورزشی.",
    image: "/images/products/table-tennis.webp",
    alt: "میز حرفه‌ای تنیس روی میز تاج اسپرت",
  },
];

const Products = () => {
  return (
    <section
      className={styles.products}
      aria-labelledby="products-title"
    >
      <div className={styles.container}>

        {/* Section Heading */}
        <div className={styles.sectionHeader}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              TAJ SPORT PRODUCTS
            </span>

            <h2 id="products-title">
              محصولات <span>تاج اسپرت</span>
            </h2>

            <p>
              تولید تخصصی تجهیزات ورزشی با تمرکز بر کیفیت،
              دوام و تجربه بهتر بازی.
            </p>
          </div>

          <Link
            href="/products"
            className={styles.allProducts}
          >
            مشاهده همه محصولات
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* Product Cards */}
        <div className={styles.productList}>
          {products.map((product) => (
            <article
              className={styles.productCard}
              key={product.id}
            >
              <div className={styles.productImage}>
                <img
                  src={publicPath(product.image)}
                  alt={product.alt}
                  className={styles.image}
                />
              </div>

              <div className={styles.productContent}>
                <span className={styles.productNumber}>
                  0{product.id}
                </span>

                <span className={styles.productEnglish}>
                  {product.englishTitle}
                </span>

                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <Link
                  href="/products"
                  className={styles.productLink}
                  aria-label={`مشاهده ${product.title}`}
                >
                  مشاهده محصول
                  <ArrowLeft size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;