
import Link from "next/link";
import type { Metadata } from "next";
import { Home, ArrowLeft, Search } from "lucide-react";

import styles from "./not-found.module.scss";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد | تاج اسپرت",
  description:
    "صفحه مورد نظر شما پیدا نشد. برای مشاهده محصولات و خدمات تاج اسپرت به صفحه اصلی مراجعه کنید.",
  robots: {
    index: false,
    follow: true,
  },
};

const NotFound = () => {
  return (
    <main className={styles.notFound}>
      <div className={styles.notFound__container}>
        <div className={styles.notFound__content}>
          <span className={styles.notFound__label}>
            خطای 404
          </span>

          <h1 className={styles.notFound__title}>
            اوه! این صفحه
            <span> از زمین بازی خارج شده!</span>
          </h1>

          <p className={styles.notFound__description}>
            متأسفانه صفحه‌ای که به دنبال آن هستید پیدا نشد.
            ممکن است آدرس اشتباه باشد یا صفحه مورد نظر حذف شده باشد.
          </p>

          <div className={styles.notFound__actions}>
            <Link
              href="/"
              className={styles.notFound__home}
            >
              <Home size={19} />
              بازگشت به صفحه اصلی
            </Link>

            <Link
              href="/"
              className={styles.notFound__back}
            >
              <ArrowLeft size={18} />
              ادامه بازدید از سایت
            </Link>
          </div>

          <div className={styles.notFound__suggestion}>
            <Search size={17} />
            <span>
              می‌توانید از صفحه اصلی، محصولات و تجهیزات ورزشی ما را
              مشاهده کنید.
            </span>
          </div>
        </div>

        <div className={styles.notFound__visual}>
          <div className={styles.notFound__circle}>
            <span className={styles.notFound__number}>404</span>

            <div className={styles.notFound__ball}>
              <div className={styles.notFound__ballPattern} />
            </div>

            <div className={styles.notFound__racket}>
              <div className={styles.notFound__racketHead} />
              <div className={styles.notFound__racketHandle} />
            </div>

            <span className={styles.notFound__visualText}>
              GAME NOT FOUND
            </span>
          </div>

          <div className={styles.notFound__decoration}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
