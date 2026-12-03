
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./gallery.module.scss";

const images = [
  {
    id: 1,
    title: "میز فوتبال‌دستی",
    category: "فوتبال‌دستی",
    image: "/images/gallery/foosball.jfif",
    alt: "تصویر میز حرفه‌ای فوتبال‌دستی تولید تاج اسپرت",
  },
  {
    id: 2,
    title: "میز تنیس روی میز",
    category: "تنیس روی میز",
    image: "/images/gallery/table-tennis.jfif",
    alt: "تصویر میز تنیس روی میز تاج اسپرت",
  },
  {
    id: 3,
    title: "جزئیات محصولات",
    category: "محصولات ورزشی",
    image: "/images/gallery/products.jfif",
    alt: "جزئیات طراحی و ساخت تجهیزات ورزشی تاج اسپرت",
  },
  {
    id: 4,
    title: "محیط تولید",
    category: "کارخانه",
    image: "/images/gallery/production.jfif",
    alt: "نمایی از محیط تولید تجهیزات ورزشی تاج اسپرت",
  },
  {
    id: 5,
    title: "تجهیزات فوتبال‌دستی",
    category: "فوتبال‌دستی",
    image: "/images/gallery/foosball-2.jfif",
    alt: "نمای نزدیک از میز فوتبال‌دستی تاج اسپرت",
  },
  {
    id: 6,
    title: "تجهیزات تنیس روی میز",
    category: "تنیس روی میز",
    image: "/images/gallery/table-tennis-2.jfif",
    alt: "نمای نزدیک از میز تنیس روی میز تاج اسپرت",
  },
  {
    id: 7,
    title: "فرآیند ساخت",
    category: "تولید",
    image: "/images/gallery/production-2.png",
    alt: "فرآیند ساخت تجهیزات ورزشی در تاج اسپرت",
  },
  {
    id: 8,
    title: "محصولات تاج اسپرت",
    category: "محصولات",
    image: "/images/gallery/products-2.png",
    alt: "مجموعه محصولات ورزشی تاج اسپرت",
  },
];

const Gallery = () => {
  return (
    <section
      className={styles.gallery}
      aria-labelledby="gallery-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              TAJ SPORT GALLERY
            </span>

            <h2 id="gallery-title">
              گالری تصاویر <span>تاج اسپرت</span>
            </h2>

            <p>
              مجموعه‌ای از تصاویر محصولات، تجهیزات ورزشی
              و مراحل تولید در تاج اسپرت.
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
          {images.map((item) => (
            <article
              className={styles.galleryItem}
              key={item.id}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={item.image}
                  alt={item.alt}
                //   fill
                //   sizes="(max-width: 480px) 50vw, (max-width: 768px) 50vw, (max-width: 1100px) 33vw, 25vw"
                  className={styles.image}
                />

                <div className={styles.imageOverlay}>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
