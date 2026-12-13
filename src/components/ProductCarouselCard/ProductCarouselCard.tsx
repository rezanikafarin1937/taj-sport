import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import styles from "./productCarouselCard.module.scss";

type Product = {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  images: {
    id: number;
    src: string;
    alt: string;
  }[];
  categories: {
    id: number;
    name: string;
    slug: string;
  }[];
};

type ProductCarouselCardProps = {
  product: Product;
};

const ProductCarouselCard = ({ product }: ProductCarouselCardProps) => {
  const image = product.images?.[0];
  const category = product.categories?.[0]?.name;

  const description = product.short_description
    ?.replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    <article className={styles.card}>
      <Link
        href={`/products/${product.id}/`}
        className={styles.cardLink}
        aria-label={`مشاهده جزئیات ${product.name}`}
      >
        <div className={styles.imageWrapper}>
          {image?.src ? (
            <img
              src={image.src}
              alt={
                image.alt?.trim() ||
                `تصویر ${product.name} | تاج اسپرت`
              }
              className={styles.image}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              TAJ SPORT
            </div>
          )}

          {category && (
            <span className={styles.category}>
              {category}
            </span>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>
            {product.name}
          </h3>

          {description && (
            <p className={styles.description}>
              {description}
            </p>
          )}

          <span className={styles.productLink}>
            مشاهده جزئیات محصول
            <ArrowLeft size={17} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ProductCarouselCard;

