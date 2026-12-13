
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import styles from "./contactCTA.module.scss";

const ContactCTA = () => {
  return (
    <section
      className={styles.contactCTA}
      aria-labelledby="contact-cta-title"
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            LET'S TALK
          </span>

          <h2 id="contact-cta-title">
            برای انتخاب تجهیزات ورزشی
            <br />
            <span>با ما در ارتباط باشید</span>
          </h2>

          <p>
            برای دریافت اطلاعات بیشتر درباره میزهای فوتبال‌دستی
            و تنیس روی میز تاج اسپرت، با ما تماس بگیرید.
            آماده پاسخگویی به پرسش‌های شما هستیم.
          </p>
        </div>

        <div className={styles.action}>
          <Link
            href="/contact/"
            className={styles.contactButton}
            aria-label="ارتباط با تاج اسپرت و دریافت مشاوره"
          >
            <MessageCircle size={19} aria-hidden="true" />
            درخواست مشاوره
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <span className={styles.caption}>
            همراه شما در انتخاب تجهیزات ورزشی
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
