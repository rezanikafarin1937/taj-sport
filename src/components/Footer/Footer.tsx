import Link from "next/link";
import { ArrowUpLeft, MapPin, Phone, Mail, Instagram } from "lucide-react";
import styles from "./footer.module.scss";

const quickLinks = [
  { title: "صفحه اصلی", href: "/" },
  { title: "درباره ما", href: "/about" },
  { title: "محصولات", href: "/products" },
  { title: "گالری تصاویر", href: "/gallery" },
  { title: "مقالات", href: "/blog" },
  { title: "تماس با ما", href: "/contact" },
];

const productLinks = [
  { title: "میز فوتبال‌دستی", href: "/products" },
  { title: "میز تنیس روی میز", href: "/products" },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerMain}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.logo}
              aria-label="صفحه اصلی تاج اسپرت"
            >
              <span className={styles.logoText}>TAJ</span>
              <span className={styles.logoSubText}>SPORT</span>
            </Link>

            <p>
              تاج اسپرت، تولیدکننده تجهیزات ورزشی با تمرکز بر میزهای فوتبال‌دستی
              و تنیس روی میز؛ همراه شما برای تجربه بهتر بازی و رقابت.
            </p>

            <Link href="/about" className={styles.brandLink}>
              آشنایی با تاج اسپرت
              <ArrowUpLeft size={17} aria-hidden="true" />
            </Link>
          </div>

          {/* Quick Links */}
          <nav className={styles.footerColumn} aria-label="لینک‌های سریع">
            <h2>دسترسی سریع</h2>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.href + link.title}>
                  <Link href={link.href}>{link.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <nav className={styles.footerColumn} aria-label="دسته‌بندی محصولات">
            <h2>محصولات</h2>

            <ul>
              {productLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.href}>{link.title}</Link>
                </li>
              ))}
              <li>
                <a
                  href="https://tajsportss.ir"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ورود به فروشگاه تاج اسپرت
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className={styles.footerColumn}>
            <h2>راه‌های ارتباطی</h2>

            <ul className={styles.contactList}>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span>
                  برای اطلاع از نشانی و اطلاعات شرکت با ما تماس بگیرید.
                </span>
              </li>

              <li>
                <Phone size={18} aria-hidden="true" />
                <Link href="/contact">تماس با تاج اسپرت</Link>
              </li>

              <li>
                <Mail size={18} aria-hidden="true" />
                <Link href="/contact">ارسال درخواست و پیام</Link>
              </li>
            </ul>

            <Link href="/contact" className={styles.contactButton}>
              ارتباط با ما
              <ArrowUpLeft size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} تمام حقوق این وب‌سایت متعلق به تاج
            اسپرت است.
          </p>

          <div className={styles.credit}>
            <span>طراحی و توسعه:</span>
            <strong>رضا نیک‌آفرین</strong>
            <span className={styles.creditDivider}>|</span>
            <span>با همکاری</span>
            <a
              href="https://YOUR-POYAPAGE-DOMAIN"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="مشاهده خدمات و نمونه‌کارهای پویا پیج"
            >
              پویا پیج
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
