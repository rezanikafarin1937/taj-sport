
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import styles from "./productCard.module.scss";

type Product = {
  id: number;
  slug: string;
  name: string;
  englishName: string;
  categoryTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
};

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
          className={styles.image}
        />

        <span className={styles.category}>
          {product.categoryTitle}
        </span>
      </div>

      <div className={styles.content}>
        <span className={styles.englishName}>
          {product.englishName}
        </span>

        <h2 className={styles.title}>
          {product.name}
        </h2>

        <p className={styles.description}>
          {product.description}
        </p>

        <ul className={styles.features}>
          {product.features.map((feature) => (
            <li key={feature}>
              <Check size={16} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href={`/contact?product=${encodeURIComponent(product.name)}`}
          className={styles.link}
          aria-label={`دریافت اطلاعات و مشاوره درباره ${product.name}`}
        >
          دریافت اطلاعات محصول
          <ArrowLeft size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
