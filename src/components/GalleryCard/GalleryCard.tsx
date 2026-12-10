import Image from "next/image";
import Link from "next/link";
import { publicPath } from "@/utils/path";
import styles from "./galleryCard.module.scss";

type GalleryItem = {
  id: number;
  slug: string;
  title: string;
  category: string;
  image: string;
  alt: string;
};

type GalleryCardProps = {
  item: GalleryItem;
};

const GalleryCard = ({ item }: GalleryCardProps) => {
  return (
    <Link
      href={`/products/${item.slug}`}
      className={styles.card}
      aria-label={`مشاهده جزئیات ${item.title}`}
    >
      <figure className={styles.figure}>
        <div className={styles.imageWrapper}>
          <img
            src={publicPath(item.image)}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className={styles.image}
          />

          <figcaption className={styles.caption}>
            <span className={styles.category}>{item.category}</span>
            <h2 className={styles.title}>{item.title}</h2>
          </figcaption>
        </div>
      </figure>
    </Link>
  );
};

export default GalleryCard;