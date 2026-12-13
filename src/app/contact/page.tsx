
import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Camera,
  ShoppingBag,
  ArrowLeft,
  Clock,
  MessageCircle,
} from "lucide-react";
import styles from "./contact.module.scss";


export const metadata: Metadata = {
  title: "تماس با تاج اسپرت | آدرس و شماره تماس تولیدی",
  description:
    "اطلاعات تماس، آدرس و راه‌های ارتباط با تاج اسپرت در اراک؛ تولیدکننده میز فوتبال‌دستی، میز پینگ‌پنگ، ایرهاکی و بیلیارد. برای دریافت مشاوره و ثبت سفارش با ما تماس بگیرید.",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    title: "تماس با تاج اسپرت | تولیدکننده تجهیزات ورزشی",
    description:
      "راه‌های ارتباط، شماره تماس و آدرس تولیدی تاج اسپرت در اراک؛ تولیدکننده انواع میز فوتبال‌دستی، پینگ‌پنگ، ایرهاکی و بیلیارد.",
    url: "/contact/",
    type: "website",
    locale: "fa_IR",
    siteName: "تاج اسپرت",
  },
};


const storeUrl = "https://rezanikafarin1937.github.io/taj-sport/";
const instagramUrl = "https://www.instagram.com/DZcqWhVMWNJ/";

const phone = "09186973506";
const email = "info@tajsportss.ir";

const address =
  "استان مرکزی، شهر اراک، کیلومتر ۱۵ جاده تهران، روستای مالک‌آباد، خیابان حکمت ۱";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address);

const contactItems = [
  {
    icon: Phone,
    title: "شماره تماس",
    value: phone,
    href: `tel:${phone}`,
    description: "برای دریافت راهنمایی و مشاوره با ما تماس بگیرید.",
  },
  {
    icon: Mail,
    title: "پست الکترونیکی",
    value: email,
    href: `mailto:${email}`,
    description: "پرسش‌ها و درخواست‌های خود را برای ما ارسال کنید.",
  },
];

const ContactPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "تاج اسپرت",
    email,
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "کیلومتر ۱۵ جاده تهران، روستای مالک‌آباد، خیابان حکمت ۱",
      addressLocality: "اراک",
      addressRegion: "استان مرکزی",
      addressCountry: "IR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: phone,
      email,
      contactType: "customer service",
      availableLanguage: ["Persian"],
    },
  };

  return (
    <main className={styles.contactPage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>TAJ SPORT | ارتباط با ما</span>

            <h1 id="contact-title">
              در کنار شما هستیم
              <br />
              <span>برای یک انتخاب بهتر</span>
            </h1>

            <p>
              برای دریافت مشاوره، اطلاع از محصولات و ثبت سفارش تجهیزات ورزشی،
              با مجموعه تاج اسپرت در ارتباط باشید. کارشناسان ما آماده پاسخ‌گویی
              به پرسش‌های شما هستند.
            </p>

            <div className={styles.heroActions}>
              <a href={`tel:${phone}`} className={styles.primaryButton}>
                تماس با ما
                <Phone size={18} />
              </a>

              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={styles.secondaryButton}>
                مشاهده آدرس
                <MapPin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.visualCircle}>
              <MessageCircle size={70} strokeWidth={1.2} />
            </div>
            <span className={styles.visualLabel}>TAJ SPORT</span>
            <span className={styles.visualText}>همراه شما در دنیای ورزش</span>
          </div>
        </div>
      </section>

      <section className={styles.introSection} aria-labelledby="intro-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>درباره محصولات ما</span>
            <h2 id="intro-title">تولید تجهیزات ورزشی با تنوع و کیفیت</h2>
          </div>

          <p className={styles.introText}>
            تاج اسپرت تولیدکننده تجهیزات ورزشی و سرگرمی از جمله انواع میزهای
            فوتبال‌دستی و تنیس روی میز (پینگ‌پنگ) در مدل‌های تاشو و ثابت، میز
            ایرهاکی و میز بیلیارد در ابعاد و اندازه‌های مختلف است. ما تلاش
            می‌کنیم با ارائه محصولات متنوع و متناسب با نیاز مشتریان، تجربه‌ای
            لذت‌بخش از ورزش و سرگرمی را برای خانه‌ها، مجموعه‌های تفریحی،
            باشگاه‌ها و محیط‌های کاری فراهم کنیم.
          </p>

          <p className={styles.introText}>
            اگر برای انتخاب مدل مناسب، ابعاد میز یا سفارش محصول به راهنمایی
            نیاز دارید، با ما تماس بگیرید. خوشحال می‌شویم در انتخابی مناسب
            همراه شما باشیم.
          </p>
        </div>
      </section>

      <section className={styles.detailsSection} aria-labelledby="details-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>راه‌های ارتباطی</span>
            <h2 id="details-title">چطور با تاج اسپرت در ارتباط باشیم؟</h2>
            <p>
              از طریق راه‌های زیر می‌توانید با مجموعه ما ارتباط برقرار کنید.
            </p>
          </div>

          <div className={styles.contactGrid}>
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <article className={styles.contactCard} key={item.title}>
                  <div className={styles.cardIcon}>
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <a href={item.href} dir="ltr">
                    {item.value}
                  </a>
                  <p>{item.description}</p>
                </article>
              );
            })}

            <article className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <Camera size={25} />
              </div>
              <h3>صفحه اینستاگرام</h3>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                مشاهده صفحه اینستاگرام
              </a>
              <p>برای مشاهده محصولات و آشنایی بیشتر با فعالیت‌های ما.</p>
            </article>

            <article className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <ShoppingBag size={25} />
              </div>
              <h3>فروشگاه اینترنتی</h3>
              <a href={storeUrl} target="_blank" rel="noopener noreferrer">
                ورود به فروشگاه تاج اسپرت
              </a>
              <p>برای مشاهده محصولات و ثبت سفارش از فروشگاه اینترنتی ما.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.addressSection} aria-labelledby="address-title">
        <div className={styles.container}>
          <div className={styles.addressContent}>
            <span className={styles.eyebrow}>موقعیت مکانی ما</span>
            <h2 id="address-title">میزبان شما در اراک هستیم</h2>

            <div className={styles.addressText}>
              <MapPin size={24} />
              <p>{address}</p>
            </div>

            <p className={styles.addressDescription}>
              برای مراجعه حضوری یا هماهنگی بازدید، لطفاً پیش از مراجعه با
              مجموعه تماس بگیرید.
            </p>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              مسیریابی و مشاهده نقشه
              <ArrowLeft size={18} />
            </a>
          </div>

          <div className={styles.addressVisual}>
            <MapPin size={54} strokeWidth={1.4} />
            <strong>TAJ SPORT</strong>
            <span>اراک، استان مرکزی</span>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div>
            <span>TAJ SPORT</span>
            <h2>برای انتخاب تجهیزات ورزشی مناسب، از ما مشاوره بگیرید.</h2>
            <p>
              از انتخاب میز فوتبال‌دستی تا تجهیزات تنیس روی میز و سایر محصولات،
              همراه شما هستیم.
            </p>
          </div>

          <a href={`tel:${phone}`} className={styles.ctaButton}>
            همین حالا تماس بگیرید
            <Phone size={19} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
