
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./blog.module.scss";

const articles = [
  {
    id: 1,
    title: "راهنمای انتخاب میز فوتبال‌دستی مناسب",
    description:
      "هنگام انتخاب میز فوتبال‌دستی، به چه نکاتی باید توجه کنیم؟ آشنایی با ویژگی‌های مهم یک میز مناسب برای استفاده خانگی و حرفه‌ای.",
    category: "فوتبال‌دستی",
    image: "/images/blog/foosball-guide.jfif",
    alt: "راهنمای انتخاب میز فوتبال‌دستی مناسب",
    href: "/blog",
  },
  {
    id: 2,
    title: "ویژگی‌های یک میز استاندارد تنیس روی میز",
    description:
      "با مهم‌ترین ویژگی‌های میز تنیس روی میز آشنا شوید و نکاتی درباره سطح بازی، ابعاد و ساختار میز بدانید.",
    category: "تنیس روی میز",
    image: "/images/blog/table-tennis-guide.jfif",
    alt: "ویژگی‌های میز تنیس روی میز استاندارد",
    href: "/blog",
  },
  {
    id: 3,
    title: "آشنایی با مراحل تولید تجهیزات ورزشی",
    description:
      "نگاهی به مراحل طراحی، آماده‌سازی قطعات و ساخت تجهیزات ورزشی و نقش دقت در فرآیند تولید.",
    category: "فرآیند تولید",
    image: "/images/blog/production-guide.jfif",
    alt: "مراحل تولید تجهیزات ورزشی در کارگاه",
    href: "/blog",
  },
];

const Blog = () => {
  return (
    <section
      className={styles.blog}
      aria-labelledby="blog-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              TAJ SPORT BLOG
            </span>

            <h2 id="blog-title">
              آخرین مطالب <span>و مقالات</span>
            </h2>

            <p>
              مطالب آموزشی و نکات کاربردی درباره فوتبال‌دستی،
              تنیس روی میز و تجهیزات ورزشی.
            </p>
          </div>

          <Link
            href="/blog"
            className={styles.allArticles}
            aria-label="مشاهده تمام مقالات تاج اسپرت"
          >
            مشاهده همه مقالات
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.articleList}>
          {articles.map((article) => (
            <article
              className={styles.articleCard}
              key={article.id}
            >
              <Link
                href={article.href}
                className={styles.articleImage}
                aria-label={`مطالعه مقاله ${article.title}`}
              >
                <Image
                  src={article.image}
                  alt={article.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className={styles.image}
                />
              </Link>

              <div className={styles.articleContent}>
                <span className={styles.category}>
                  {article.category}
                </span>

                <h3>
                  <Link href={article.href}>
                    {article.title}
                  </Link>
                </h3>

                <p>{article.description}</p>

                <Link
                  href={article.href}
                  className={styles.readMore}
                  aria-label={`ادامه مطلب: ${article.title}`}
                >
                  ادامه مطلب
                  <ArrowLeft size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
