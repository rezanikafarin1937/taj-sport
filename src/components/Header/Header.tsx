"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Package,
  Building2,
  Images,
  Phone,
} from "lucide-react";
import styles from "./header.module.scss";

const routes = [
  { title: "صفحه اصلی", href: "/" },
  { title: "محصولات", href: "/products" },
  { title: "درباره ما", href: "/about" },
  { title: "گالری تصاویر", href: "/gallery" },
  { title: "مقالات", href: "/blog" },
  { title: "تماس", href: "/contact" },
];

const mobileRoutes = [
  { title: "خانه", href: "/", icon: House },
  { title: "محصولات", href: "/products", icon: Package },
  { title: "درباره ما", href: "/about", icon: Building2 },
  { title: "گالری", href: "/gallery", icon: Images },
  { title: "تماس", href: "/contact", icon: Phone },
];

const Header = () => {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span className={styles.logoText}>TAJ</span>
          <span className={styles.logoSubText}>SPORT</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.navbar} aria-label="منوی اصلی">
          <ul className={styles.navList}>
            {routes.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className={isActive(route.href) ? styles.activeLink : ""}
                  aria-current={isActive(route.href) ? "page" : undefined}
                >
                  {route.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact Button */}
        <Link href="/contact" className={styles.contactButton}>
          درخواست مشاوره
          <span>←</span>
        </Link>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className={styles.mobileNav} aria-label="منوی موبایل">
        {mobileRoutes.map((route) => {
          const Icon = route.icon;
          const active = isActive(route.href);

          return (
            <Link
              key={route.href}
              href={route.href}
              className={`${styles.mobileNavItem} ${
                active ? styles.mobileActive : ""
              }`}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={21} strokeWidth={active ? 2.3 : 1.8} />
              <span>{route.title}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;










// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import styles from "./header.module.scss";

// const routes = [
//   { title: "صفحه اصلی", href: "/" },
//   { title: "محصولات", href: "/products" },
//   { title: "درباره ما", href: "/about" },
//   { title: "گالری تصاویر", href: "/gallery" },
//   { title: "مقالات", href: "/blog" },
//   { title: "تماس", href: "/contact" },
// ];

// const Header = () => {
//   const pathname = usePathname();
//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <header className={styles.header}>
//       <div className={styles.container}>
//         {/* Logo */}
//         <Link href="/" className={styles.logo} onClick={closeMenu}>
//           <span className={styles.logoText}>TAJ</span>
//           <span className={styles.logoSubText}>SPORT</span>
//         </Link>

//         {/* Navigation */}
//         <nav className={`${styles.navbar} ${menuOpen ? styles.active : ""}`}>
//           <ul className={styles.navList}>
//             {routes.map((route) => {
//               const isActive =
//                 pathname === route.href ||
//                 (route.href !== "/" && pathname.startsWith(`${route.href}/`));

//               return (
//                 <li key={route.href}>
//                   <Link
//                     href={route.href}
//                     className={isActive ? styles.activeLink : ""}
//                     onClick={closeMenu}
//                   >
//                     {route.title}
//                   </Link>
//                 </li>
//               );
//             })}
//           </ul>
//         </nav>

//         {/* <Navbar /> */}

//         {/* Contact Button */}
//         <Link href="/contact" className={styles.contactButton}>
//           درخواست مشاوره
//           <span>←</span>
//         </Link>

//       </div>
//     </header>
//   );
// };

// export default Header;

