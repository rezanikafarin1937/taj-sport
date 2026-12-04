
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, CalendarDays } from "lucide-react";
import articles from "../../../../public/database/articles.json";
import styles from "./article.module.scss";

type Article = {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  alt: string;
  date: string;
  readTime: string;
  featured: boolean;
};

const articleList = articles as Article[];

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const getArticle = (slug: string) => {
  return articleList.find((article) => article.slug === slug);
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articleList.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return {
      title: "مقاله پیدا نشد | تاج اسپرت",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return {
    title: `${article.title} | مجله تاج اسپرت`,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [
        {
          url: article.image,
          alt: article.alt,
        },
      ],
    },
  };
}

const ArticlePage = async ({ params }: ArticlePageProps) => {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articleList
    .filter(
      (item) =>
        item.id !== article.id &&
        item.category === article.category
    )
    .slice(0, 3);

  return (
    <main className={styles.articlePage}>
      <section className={styles.articleSection}>
        <div className={styles.container}>
          <div className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">مقالات</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.category}</span>
          </div>

          <article className={styles.article}>
            <header className={styles.articleHeader}>
              <span className={styles.category}>
                {article.category}
              </span>

              <h1>{article.title}</h1>

              <p className={styles.excerpt}>
                {article.excerpt}
              </p>

              <div className={styles.meta}>
                <span>
                  <CalendarDays size={16} aria-hidden="true" />
                  {article.date}
                </span>

                <span>
                  <Clock3 size={16} aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>
            </header>

            <div className={styles.coverImage}>
              <Image
                src={article.image}
                alt={article.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1100px"
                className={styles.image}
              />
            </div>

            <div className={styles.articleContent}>
              <h2>مقدمه</h2>

              <p>
                {article.excerpt}
              </p>

              <p>
                ورزش و فعالیت بدنی بخش مهمی از یک سبک زندگی پویا
                هستند. انتخاب فعالیت مناسب و ایجاد فرصت‌هایی برای
                تحرک و سرگرمی می‌تواند تجربه روزمره ما را جذاب‌تر کند.
              </p>

              <h2>چرا این موضوع اهمیت دارد؟</h2>

              <p>
                توجه به ورزش و سرگرمی فقط به انجام تمرین‌های
                حرفه‌ای محدود نمی‌شود. فعالیت‌های ساده و بازی‌های
                دوستانه نیز می‌توانند فرصتی برای تحرک، تعامل و
                گذراندن اوقات خوش در کنار دیگران فراهم کنند.
              </p>

              <h2>چگونه شروع کنیم؟</h2>

              <p>
                بهتر است فعالیتی را انتخاب کنید که با علاقه،
                فضای در دسترس و شرایط شما هماهنگ باشد. استمرار
                در فعالیت و لذت بردن از آن، شروع مناسبی برای
                ایجاد یک عادت مثبت است.
              </p>

              <h2>انتخاب تجهیزات مناسب</h2>

              <p>
                اگر به بازی‌های گروهی علاقه دارید، فوتبال‌دستی
                و تنیس روی میز می‌توانند گزینه‌هایی جذاب برای
                خانه، باشگاه، مجموعه‌های تفریحی و محیط‌های کاری
                باشند. هنگام انتخاب تجهیزات، کیفیت ساخت،
                فضای مورد نیاز و نوع استفاده را در نظر بگیرید.
              </p>

              <p>
                برای آشنایی با محصولات تاج اسپرت و دریافت
                اطلاعات بیشتر می‌توانید از بخش محصولات بازدید
                کنید.
              </p>
            </div>

            <div className={styles.articleFooter}>
              <span>مجله ورزشی تاج اسپرت</span>

              <Link href="/products">
                مشاهده محصولات
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section
          className={styles.relatedSection}
          aria-labelledby="related-title"
        >
          <div className={styles.container}>
            <h2 id="related-title">مطالب مرتبط</h2>

            <div className={styles.relatedList}>
              {relatedArticles.map((item) => (
                <article key={item.id} className={styles.relatedCard}>
                  <Link href={`/blog/${item.slug}`}>
                    <div className={styles.relatedImage}>
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 600px) 100vw, 33vw"
                      />
                    </div>

                    <div className={styles.relatedContent}>
                      <span>{item.category}</span>
                      <h3>{item.title}</h3>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div>
            <span>TAJ SPORT</span>
            <h2>ورزش و سرگرمی را به لحظه‌های خود اضافه کنید</h2>
            <p>
              برای آشنایی با میزهای فوتبال‌دستی و تنیس روی میز
              تاج اسپرت، محصولات ما را مشاهده کنید.
            </p>
          </div>

          <Link href="/contact" className={styles.contactButton}>
            ارتباط با تاج اسپرت
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ArticlePage;
