
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.scss";

export const metadata: Metadata = {
  title: "درباره تاج اسپرت | داستان تلاش و کیفیت",
  description:
    "با داستان شکل‌گیری تاج اسپرت و مسیر تلاش دو برادر، حجت بغدادی و مجید بغدادی آشنا شوید؛ تولیدکننده میز فوتبال‌دستی، پینگ‌پنگ، ایرهاکی و بیلیارد با تمرکز بر کیفیت.",
  keywords: [
    "درباره تاج اسپرت",
    "حجت بغدادی",
    "مجید بغدادی",
    "تولید تجهیزات ورزشی",
    "تولید میز فوتبال دستی",
    "تولید میز پینگ پنگ",
    "صادرات تجهیزات ورزشی",
  ],
  openGraph: {
    title: "داستان تاج اسپرت | از یک کارگاه کوچک تا بازارهای منطقه",
    description:
      "روایت تلاش، پشتکار و کیفیت؛ داستان شکل‌گیری و رشد مجموعه تولیدی تاج اسپرت.",
    type: "website",
    locale: "fa_IR",
  },
};

const founders = [
  {
    name: "حجت بغدادی",
    role: "بنیان‌گذار تاج اسپرت",
    image: "/images/about/hojjat-baghdadi.jfif",
    alt: "حجت بغدادی، از بنیان‌گذاران مجموعه تولیدی تاج اسپرت",
    description:
      "حجت بغدادی به همراه برادر کوچک‌ترش، مجید، مسیر شکل‌گیری و توسعه تاج اسپرت را آغاز کرد؛ مسیری که با کار و تلاش مستمر و باور به کیفیت ادامه پیدا کرد.",
  },
  {
    name: "مجید بغدادی",
    role: "بنیان‌گذار تاج اسپرت",
    image: "/images/about/majid-baghdadi.jfif",
    alt: "مجید بغدادی، از بنیان‌گذاران مجموعه تولیدی تاج اسپرت",
    description:
      "مجید بغدادی در کنار برادرش، از نخستین روزهای فعالیت تا توسعه کارگاه، در مسیر تولید و گسترش محصولات تاج اسپرت همراه بوده است.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "تاج اسپرت",
  description:
    "مجموعه تولیدی تجهیزات ورزشی شامل میز فوتبال‌دستی، میز پینگ‌پنگ، ایرهاکی و بیلیارد.",
  email: "info@tajsportss.ir",
  telephone: "+989186973506",
  founder: [
    {
      "@type": "Person",
      name: "حجت بغدادی",
    },
    {
      "@type": "Person",
      name: "مجید بغدادی",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "اراک",
    addressRegion: "استان مرکزی",
    addressCountry: "IR",
    streetAddress:
      "کیلومتر ۱۵ جاده تهران، روستای مالک‌آباد، خیابان حکمت ۱",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <main className={styles.aboutPage}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>داستان تاج اسپرت</span>

              <h1>
                از یک کارگاه کوچک
                <br />
                تا نامی در مسیر <span>تولید و کیفیت</span>
              </h1>

              <p>
                داستان تاج اسپرت، روایت دو برادر است که با تکیه بر تجربه،
                تلاش و تعهد به کیفیت، قدم در مسیر تولید تجهیزات ورزشی
                گذاشتند و کسب‌وکار خود را از نقطه‌ای کوچک آغاز کردند.
              </p>

              <div className={styles.heroActions}>
                <Link href="/products" className={styles.primaryButton}>
                  مشاهده محصولات
                </Link>

                <Link href="/contact" className={styles.outlineButton}>
                  ارتباط با ما
                </Link>
              </div>
            </div>

            <div className={styles.heroImage}>
              <img
                src="/images/about/hojjat-baghdadi.jfif"
                alt="حجت بغدادی در معرفی مجموعه تاج اسپرت"
                // width={335}
                // height={597}
                // priority
              />
              <div className={styles.imageCaption}>
                <span>تاج اسپرت</span>
                <strong>ساخته‌شده با تلاش و پشتکار</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Story - Part 1 */}
        <section className={styles.storySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>فصل اول | نقطه شروع</span>
              <h2>همه‌چیز از یک تصمیم شروع شد</h2>
              <p>
                پیش از آنکه تاج اسپرت به یک مجموعه تولیدی تبدیل شود،
                داستان دو برادر با سال‌ها کار، تجربه و سختی آغاز شده بود.
              </p>
            </div>

            <div className={styles.storyGrid}>
              <div className={styles.storyText}>
                <span className={styles.storyNumber}>01</span>

                <h3>سال‌هایی دور از خانه، برای ساختن آینده‌ای بهتر</h3>

                <p>
                  حجت بغدادی و برادر کوچک‌ترش مجید، پیش از راه‌اندازی
                  کسب‌وکار خود، بیش از ۱۱ سال در یک واحد صنعتی در شهرستان
                  دلیجان مشغول به کار بودند؛ شهری که فاصله آن از محل
                  زندگی‌شان در اراک، رفت‌وآمد و تحمل شرایط کاری را برایشان
                  دشوار می‌کرد.
                </p>

                <p>
                  سال‌های کار و تجربه، برای آن‌ها تنها گذراندن روزهای
                  کاری نبود. این دوران فرصتی بود برای یادگیری، شناخت
                  فضای تولید و آشنایی با سختی‌ها و مسئولیت‌های یک کار
                  صنعتی.
                </p>

                <p>
                  اما در کنار تمام این تجربه‌ها، یک خواسته در ذهنشان
                  شکل گرفته بود: روزی بتوانند با تکیه بر توانایی‌های
                  خودشان، کاری مستقل راه‌اندازی کنند و حاصل تلاششان را
                  در مجموعه‌ای متعلق به خودشان ببینند.
                </p>
              </div>

              <div className={styles.storyVisual}>
                <div className={styles.storyQuote}>
                  <span>«</span>
                  <p>
                    مسیرهای بزرگ، گاهی از کوچک‌ترین قدم‌ها آغاز می‌شوند.
                  </p>
                </div>
                <div className={styles.storyAccent} />
              </div>
            </div>
          </div>
        </section>

        {/* Story - Part 2 */}
        <section className={styles.beginningSection}>
          <div className={styles.container}>
            <div className={styles.beginningImage}>
              <img
                src="/images/about/majid-baghdadi.jfif"
                alt="مجید بغدادی در فضای کارگاه تاج اسپرت"
                // width={335}
                // height={597}
              />
            </div>

            <div className={styles.beginningContent}>
              <span className={styles.eyebrow}>فصل دوم | آغاز تولید</span>

              <h2>از یک کارگاه کوچک در خانه تا ساختن یک مجموعه</h2>

              <p>
                سرانجام تصمیم خود را عملی کردند. حجت و مجید فعالیت مستقل
                خود را از یک کارگاه کوچک در همان خانه‌ای که در آن زندگی
                می‌کردند آغاز کردند؛ شروعی ساده، اما همراه با انگیزه‌ای
                بزرگ.
              </p>

              <p>
                در آن روزها امکانات محدود بود و مسیر پیش رو آسان به نظر
                نمی‌رسید. با این حال، آن‌ها به جای منتظر ماندن برای فراهم
                شدن شرایط ایده‌آل، از همان امکانات موجود استفاده کردند
                و قدم‌به‌قدم کارشان را پیش بردند.
              </p>

              <p>
                آنچه این شروع کوچک را به یک مسیر جدی تبدیل کرد، استمرار
                در کار، یادگیری مداوم و حساسیت نسبت به کیفیت محصول بود.
                هر تجربه، فرصتی برای بهتر شدن و هر مرحله، قدمی برای
                ساختن آینده‌ای بزرگ‌تر به شمار می‌رفت.
              </p>

              <p>
                به مرور زمان، کارگاه کوچک آن‌ها توسعه پیدا کرد و امروز
                تاج اسپرت به مجموعه‌ای تولیدی تبدیل شده است که محصولات
                متنوعی در حوزه تجهیزات ورزشی و سرگرمی تولید می‌کند.
              </p>
            </div>
          </div>
        </section>

        {/* Founders */}
        <section className={styles.foundersSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>بنیان‌گذاران مجموعه</span>
              <h2>دو برادر، یک مسیر مشترک</h2>
              <p>
                پشت شکل‌گیری تاج اسپرت، تلاش و همراهی دو برادر قرار دارد
                که تصمیم گرفتند تجربه و انگیزه خود را به یک فعالیت تولیدی
                مستقل تبدیل کنند.
              </p>
            </div>

            <div className={styles.foundersGrid}>
              {founders.map((founder) => (
                <article className={styles.founderCard} key={founder.name}>
                  <div className={styles.founderImage}>
                    <img
                      src={founder.image}
                      alt={founder.alt}
                    //   width={335}
                    //   height={597}
                    />
                  </div>

                  <div className={styles.founderInfo}>
                    <span>{founder.role}</span>
                    <h3>{founder.name}</h3>
                    <p>{founder.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Growth and Export */}
        <section className={styles.growthSection}>
          <div className={styles.container}>
            <div className={styles.growthContent}>
              <span className={styles.eyebrow}>فصل سوم | توسعه و گسترش</span>

              <h2>وقتی کیفیت، مرزها را پشت سر می‌گذارد</h2>

              <p>
                رشد تاج اسپرت تنها به بزرگ‌تر شدن فضای کارگاه محدود
                نماند. با توسعه فعالیت تولیدی و گسترش محصولات، دامنه
                فعالیت این مجموعه نیز فراتر از بازار داخلی رفت.
              </p>

              <p>
                امروز محصولات تاج اسپرت علاوه بر عرضه در ایران، به
                کشورهای همسایه از جمله تاجیکستان و عراق نیز صادر
                می‌شوند؛ اتفاقی که حاصل سال‌ها تلاش و پایبندی به اصول
                تولید است.
              </p>

              <p>
                برای این مجموعه، صادرات تنها به معنای ارسال محصول به
                کشوری دیگر نیست؛ بلکه فرصتی است برای معرفی توان تولید
                داخلی و نشان دادن نتیجه تلاش یک گروه تولیدی ایرانی.
              </p>
            </div>

            <div className={styles.exportPanel}>
              <div className={styles.exportIcon}>🌍</div>
              <strong>از اراک تا بازارهای منطقه</strong>
              <p>
                حضور محصولات تاج اسپرت در ایران و کشورهای همسایه
              </p>

              <div className={styles.exportCountries}>
                <span>ایران</span>
                <span>تاجیکستان</span>
                <span>عراق</span>
                <span>کشورهای همسایه</span>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className={styles.valuesSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>نگاه ما به تولید</span>
              <h2>رمز موفقیت از نگاه تاج اسپرت</h2>
              <p>
                ما باور داریم که رشد پایدار یک مجموعه تولیدی، بدون
                تلاش مستمر و توجه واقعی به کیفیت امکان‌پذیر نیست.
              </p>
            </div>

            <div className={styles.valuesGrid}>
              <article className={styles.valueCard}>
                <span className={styles.valueNumber}>01</span>
                <h3>کار و تلاش</h3>
                <p>
                  باور به اینکه هیچ پیشرفتی بدون کار مداوم و مسئولیت‌پذیری
                  به دست نمی‌آید.
                </p>
              </article>

              <article className={styles.valueCard}>
                <span className={styles.valueNumber}>02</span>
                <h3>پشتکار</h3>
                <p>
                  ادامه دادن مسیر، حتی زمانی که امکانات محدود و
                  شرایط دشوار است.
                </p>
              </article>

              <article className={styles.valueCard}>
                <span className={styles.valueNumber}>03</span>
                <h3>تأکید بر کیفیت</h3>
                <p>
                  توجه به کیفیت محصول به عنوان یکی از مهم‌ترین
                  اصول فعالیت و رشد مجموعه.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className={styles.productsSection}>
          <div className={styles.container}>
            <div className={styles.productsContent}>
              <span className={styles.eyebrow}>محصولات تاج اسپرت</span>
              <h2>تولید تجهیزات ورزشی و سرگرمی</h2>
              <p>
                تاج اسپرت در زمینه تولید انواع میز فوتبال‌دستی،
                میز پینگ‌پنگ تاشو و ثابت، میز ایرهاکی و میز بیلیارد
                در ابعاد مختلف فعالیت می‌کند.
              </p>
              <Link href="/products" className={styles.primaryButton}>
                آشنایی با محصولات
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <div>
              <span className={styles.eyebrow}>همراه مسیر ما باشید</span>
              <h2>برای دریافت اطلاعات بیشتر با ما در ارتباط باشید</h2>
              <p>
                برای آشنایی با محصولات، دریافت مشاوره و ثبت درخواست
                همکاری با مجموعه تاج اسپرت تماس بگیرید.
              </p>
            </div>

            <Link href="/contact" className={styles.ctaButton}>
              تماس با تاج اسپرت
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
