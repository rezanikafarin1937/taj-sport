import { publicPath } from "@/utils/path";
import styles from "./logo.module.scss";

const Logo = () => {
  return (
    <aside className={styles.logo}>
      <span className={styles.logo__top}>
        <i className={styles.logo__logoTitle}>TAJ</i>
        <img src={publicPath("/logo/logo.png")} alt="تاج اسپرت" />
      </span>

      <i className={`${styles.logo__logoTitle} ${styles.logo__bottom}`}>
        SPORT
      </i>
    </aside>
  );
};

export default Logo;