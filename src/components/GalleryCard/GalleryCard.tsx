
import Image from "next/image";
import styles from "./galleryCard.module.scss";

type GalleryItem = {
  id: number;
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
    <figure className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 600px) 50vw, (max-width: 992px) 33vw, 25vw"
          className={styles.image}
        />

        <figcaption className={styles.caption}>
          <span className={styles.category}>{item.category}</span>
          <h2 className={styles.title}>{item.title}</h2>
        </figcaption>
      </div>
    </figure>
  );
};

export default GalleryCard;
