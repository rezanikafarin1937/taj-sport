import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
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
    <article
      className={`${styles.card} ${featured ? styles.featured : ""}`}
    >
      <Link
        href={`/blog/${article.slug}`}
        className={styles.imageLink}
        aria-label={`مطالعه مقاله ${article.title}`}
      >
        <div className={styles.imageWrapper}>
          <Image
            src={article.image}
            alt={article.alt}
            fill
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
            }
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
          <Link href={`/blog/${article.slug}`}>
            {article.title}
          </Link>
        </h2>

        <p className={styles.excerpt}>
          {article.excerpt}
        </p>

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
