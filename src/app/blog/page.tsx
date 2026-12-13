
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Sparkles } from "lucide-react";
import BlogCard from "@/components/BlogCard/BlogCard";
import articles from "../../../public/database/articles.json";
import styles from "./blog.module.scss";


export const metadata: Metadata = {
  title: "مجله ورزشی تاج اسپرت | مقالات ورزش و تجهیزات ورزشی",
  description:
    "در مجله تاج اسپرت مقالات آموزشی درباره فوتبال‌دستی، تنیس روی میز، ورزش و سرگرمی، راهنمای خرید و نگهداری تجهیزات ورزشی را مطالعه کنید.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    title: "مجله ورزشی تاج اسپرت | مقالات و راهنماها",
    description:
      "مطالب آموزشی و کاربردی درباره ورزش، فوتبال‌دستی، تنیس روی میز و تجهیزات ورزشی.",
    url: "/blog/",
    type: "website",
    locale: "fa_IR",
    siteName: "تاج اسپرت",
  },
};

const featuredArticles = articles.filter((article) => article.featured);
const otherArticles = articles.filter((article) => !article.featured);

const categories = [
  "سلامت و ورزش",
  "ورزش و سرگرمی",
  "فوتبال‌دستی",
  "تنیس روی میز",
  "راهنمای خرید",
  "سبک زندگی",
];

const BlogPage = () => {
  return (
    <main className={styles.blogPage}>
      <section className={styles.hero} aria-labelledby="blog-title">
        <div className={styles.container}>
          <div className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">مقالات</span>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              TAJ SPORT MAGAZINE
            </span>

            <h1 id="blog-title">
              مجله ورزشی <span>تاج اسپرت</span>
            </h1>

            <p>
              دنیای ورزش فقط به تمرین و رقابت محدود نمی‌شود؛
              ورزش و سرگرمی می‌توانند لحظه‌های شادتر،
              ارتباطات بهتر و سبک زندگی پویاتری برای ما بسازند.
              در مجله تاج اسپرت با دنیای ورزش و تجهیزات ورزشی بیشتر آشنا شوید.
            </p>

            <Link href="/products" className={styles.heroButton}>
              مشاهده محصولات
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.heroFeatures}>
            <div>
              <BookOpen size={20} aria-hidden="true" />
              <span>مطالب آموزشی و کاربردی</span>
            </div>

            <div>
              <Sparkles size={20} aria-hidden="true" />
              <span>ایده‌هایی برای زندگی پویاتر</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.featuredSection}
        aria-labelledby="featured-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                EDITOR'S CHOICE
              </span>
              <h2 id="featured-title">مطالب منتخب</h2>
            </div>

            <p>
              پیشنهادهایی برای آشنایی بیشتر با ورزش،
              سرگرمی و انتخاب تجهیزات مناسب.
            </p>
          </div>

          <div className={styles.featuredList}>
            {featuredArticles.map((article) => (
              <BlogCard
                key={article.id}
                article={article}
                featured
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.categoriesSection}
        aria-labelledby="categories-title"
      >
        <div className={styles.container}>
          <div className={styles.categoryHeading}>
            <h2 id="categories-title">موضوعات مجله</h2>
            <p>با موضوعات متنوع ورزشی و سرگرمی آشنا شوید.</p>
          </div>

          <div className={styles.categoryList}>
            {categories.map((category) => (
              <span key={category} className={styles.categoryItem}>
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.articlesSection}
        aria-labelledby="articles-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                LATEST ARTICLES
              </span>
              <h2 id="articles-title">مطالب بیشتر برای مطالعه</h2>
            </div>

            <p>
              راهنماها و مطالب کاربردی برای انتخاب بهتر
              و استفاده مفیدتر از تجهیزات ورزشی.
            </p>
          </div>

          <div className={styles.articleList}>
            {otherArticles.map((article) => (
              <BlogCard
                key={article.id}
                article={article}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactContent}>
            <span>MAKE YOUR MOMENTS ACTIVE</span>

            <h2>
              وقت آن رسیده که سرگرمی و تحرک را به زندگی خود اضافه کنید!
            </h2>

            <p>
              با انتخاب تجهیزات مناسب فوتبال‌دستی و تنیس روی میز،
              فضایی جذاب برای بازی، رقابت و دورهمی بسازید.
            </p>
          </div>

          <Link href="/products" className={styles.contactButton}>
            آشنایی با محصولات
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default BlogPage;
