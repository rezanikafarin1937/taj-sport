import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import styles from "./aboutPreview.module.scss";

const features = [
  "تولید تخصصی تجهیزات ورزشی",
  "تمرکز بر کیفیت و دوام محصولات",
  "توجه به جزئیات در فرآیند ساخت",
];

const AboutPreview = () => {
  return (
    <section
      className={styles.about}
      aria-labelledby="about-title"
    >
      <div className={styles.container}>

        {/* Factory Image */}
        <div className={styles.visual}>
          <div className={styles.imageWrapper}>
            <Image
              src="/images/about/factory.jfif"
              alt="محیط کارخانه و فرآیند تولید تجهیزات ورزشی تاج اسپرت"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.image}
            />
          </div>

          <div className={styles.imageCaption}>
            <span>TAJ SPORT</span>
            <p>از تولید تا تجربه بهتر بازی</p>
          </div>

          <div className={styles.imageBadge}>
            <span>TAJ</span>
            <small>SPORT</small>
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            ABOUT TAJ SPORT
          </span>

          <h2 id="about-title">
            آشنایی با <span>تاج اسپرت</span>
          </h2>

          <p className={styles.description}>
            تاج اسپرت در زمینه تولید تجهیزات ورزشی،
            با تمرکز بر ساخت میزهای حرفه‌ای فوتبال‌دستی
            و تنیس روی میز فعالیت می‌کند. هدف ما ارائه
            محصولاتی با طراحی کاربردی، کیفیت ساخت مناسب
            و دوام مطلوب برای محیط‌های ورزشی و تفریحی است.
          </p>

          <p className={styles.factoryDescription}>
            در مسیر تولید، توجه به انتخاب مواد اولیه،
            دقت در ساخت و کنترل کیفیت از اهمیت ویژه‌ای
            برخوردار است.
          </p>

          {/* Features */}
          <ul className={styles.features}>
            {features.map((feature) => (
              <li key={feature}>
                <CheckCircle2
                  size={19}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* More Link */}
          <Link
            href="/about"
            className={styles.aboutButton}
          >
            بیشتر درباره تاج اسپرت
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default AboutPreview;
