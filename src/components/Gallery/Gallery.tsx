
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getProducts } from "@/lib/products";
import styles from "./gallery.module.scss";
import { Product } from '../../lib/products';

const Gallery = async () => {
  let products = await getProducts();
  if (products.length > 8){
    products = products.slice(0,8);
    console.log("BIg")
  }


  // const images = products.flatMap((product) =>
  //   (product.images || [])
  //     .filter((image) => image.src)
  //     .map((image) => ({
  //       id: `${product.id}-${image.id}`,
  //       productId: product.id,
  //       title: product.name,
  //       category: product.categories?.[0]?.name || "محصولات ورزشی",
  //       image: image.src,
  //       alt: image.alt || `تصویر ${product.name} از تاج اسپرت`,
  //     })),
  // );

  const images = products.flatMap((product) =>
  (product.images || [])
    .filter((image) => image.src)
    .map((image) => ({
      id: `${product.id}-${image.id}`,
      productId: product.id,
      title: product.name,
      category: product.categories?.[0]?.name || "محصولات ورزشی",
      image: image.src,
      alt: image.alt || `تصویر ${product.name} از تاج اسپرت`,
    })),
).slice(0, 8);

  return (
    <section className={styles.gallery} aria-labelledby="gallery-title">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>TAJ SPORT GALLERY</span>

            <h2 id="gallery-title">
              گالری تصاویر <span>تاج اسپرت</span>
            </h2>

            <p>
              مجموعه‌ای از تصاویر محصولات و تجهیزات ورزشی تاج اسپرت.
            </p>
          </div>

          <Link
            href="/gallery"
            className={styles.allGallery}
            aria-label="مشاهده تمام تصاویر گالری تاج اسپرت"
          >
            مشاهده همه تصاویر
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.galleryList}>
          {images.map((item,index) => (
            <Link
              href={`/products/${item.productId}/`}
              className={styles.galleryItem}
              key={index}
              aria-label={`مشاهده جزئیات ${item.title}`}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={styles.image}
                />

                <div className={styles.imageOverlay}>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

