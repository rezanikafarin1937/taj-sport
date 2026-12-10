import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { publicPath } from "@/utils/path";
import styles from "./blogCard.module.scss";

type Article = {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  alt: string;
  readTime: string;
};

type BlogCardProps = {
  article: Article;
  featured?: boolean;
};

const BlogCard = ({ article, featured = false }: BlogCardProps) => {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <Link
        href={`/blog/${article.slug}`}
        className={styles.imageLink}
        aria-label={`مطالعه مقاله ${article.title}`}
      >
        <div className={styles.imageWrapper}>
          <img
            src={publicPath(article.image)}
            alt={article.alt}
            loading="lazy"
            decoding="async"
            className={styles.image}
          />
          <span className={styles.category}>{article.category}</span>
        </div>
      </Link>

      <div className={styles.content}>
        <div className={styles.meta}>
          <Clock3 size={15} aria-hidden="true" />
          <span>{article.readTime}</span>
        </div>

        <h2 className={styles.title}>
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h2>

        <p className={styles.excerpt}>{article.excerpt}</p>

        <Link
          href={`/blog/${article.slug}`}
          className={styles.readMore}
          aria-label={`ادامه مطالعه: ${article.title}`}
        >
          ادامه مطلب
          <ArrowLeft size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;