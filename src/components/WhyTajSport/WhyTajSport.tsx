
import {
  Award,
  ShieldCheck,
  Settings,
  Headset,
} from "lucide-react";

import styles from "./whyTajSport.module.scss";

const features = [
  {
    id: 1,
    title: "کیفیت ساخت",
    description:
      "توجه به کیفیت مواد اولیه، دقت در ساخت و جزئیات فنی برای تولید تجهیزات ورزشی بادوام.",
    icon: Award,
  },
  {
    id: 2,
    title: "استاندارد و دوام",
    description:
      "طراحی و تولید محصولات با تمرکز بر استحکام ساختار و ارائه تجربه‌ای مطمئن در استفاده.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "تخصص در تولید",
    description:
      "تمرکز تخصصی بر تولید میزهای فوتبال‌دستی و تنیس روی میز متناسب با نیازهای ورزشی.",
    icon: Settings,
  },
  {
    id: 4,
    title: "پشتیبانی و مشاوره",
    description:
      "ارائه راهنمایی و مشاوره برای انتخاب تجهیزات مناسب با نیاز و فضای مورد استفاده.",
    icon: Headset,
  },
];

const WhyTajSport = () => {
  return (
    <section
      className={styles.whyTajSport}
      aria-labelledby="why-taj-sport-title"
    >
      <div className={styles.container}>

        {/* Section Heading */}
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            WHY TAJ SPORT
          </span>

          <h2 id="why-taj-sport-title">
            چرا <span>تاج اسپرت</span>؟
          </h2>

          <p>
            کیفیت، تخصص و توجه به جزئیات؛
            اصولی که در مسیر تولید تجهیزات ورزشی تاج اسپرت
            مورد توجه قرار می‌گیرند.
          </p>
        </div>

        {/* Features */}
        <div className={styles.featureList}>
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className={styles.featureCard}
                key={feature.id}
              >
                <div className={styles.featureIcon}>
                  <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                </div>

                <span className={styles.featureNumber}>
                  0{feature.id}
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyTajSport;
