import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { publicPath } from "@/utils/path";
import styles from "./hero.module.scss";

const Hero = () => {
  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      <div className={styles.container}>

        {/* Content */}
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            TAJ SPORT | تجهیزات ورزشی
          </span>

          <h1 id="hero-title">
            تجربه‌ای متفاوت
            <br />
            از <span>بازی و رقابت</span>
          </h1>

          <p className={styles.description}>
            تاج اسپرت، تولیدکننده میزهای حرفه‌ای فوتبال‌دستی
            و تنیس روی میز؛ همراه شما برای ساختن تجربه‌ای
            بهتر از ورزش و سرگرمی.
          </p>

          <div className={styles.actions}>
            <Link
              href="/products"
              className={styles.primaryButton}
            >
              مشاهده محصولات
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>

            <Link
              href="/about"
              className={styles.secondaryButton}
            >
              آشنایی با تاج اسپرت
              <ArrowUpLeft size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.features}>
            <div>
              <span className={styles.featureNumber}>01</span>
              <span>فوتبال‌دستی</span>
            </div>

            <div>
              <span className={styles.featureNumber}>02</span>
              <span>تنیس روی میز</span>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className={styles.visual}>
          <div
            className={styles.image}
            style={{
              backgroundImage: `
                linear-gradient(
                  0deg,
                  rgba(16, 36, 62, 0.45),
                  transparent 55%
                ),
                url("${publicPath("/images/hero/hero-banner.webp")}")
              `,
            }}
            role="img"
            aria-label="میزهای حرفه‌ای فوتبال‌دستی و تنیس روی میز تاج اسپرت"
          />

          <div className={styles.imageCaption}>
            <span>TAJ SPORT</span>
            <p>ساختن لحظه‌های رقابت</p>
          </div>

          <div className={styles.visualBadge} aria-hidden="true">
            <span>TAJ</span>
            <small>SPORT</small>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;