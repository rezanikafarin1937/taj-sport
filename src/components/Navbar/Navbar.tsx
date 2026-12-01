import Link from "next/link";
import { routes } from "@/routes/RouteManager.js";
import styles from "./navbar.module.scss";
const Navbar = () => {
  return (
    <nav aria-label="منوی اصلی">
      <ul className={styles.navbar}>
        {routes.map((route) => (
          <li key={route.key}>
            <Link href={route.href}>{route.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
