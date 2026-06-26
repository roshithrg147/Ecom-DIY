"use client";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import styles from "./Header.module.css";
import { useEffect, useState } from "react";

export default function Header() {
  const items = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={`${styles.header} glass-panel`}>
      <div className={`container ${styles.headerContainer}`}>
        <Link href="/" className={styles.logo}>
          Ecom<span className={styles.logoAccent}>DIY</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/products" className={styles.navLink}>Products</Link>
          <Link href="/categories" className={styles.navLink}>Categories</Link>
          <Link href="/cart" className={styles.cartLink}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="8" cy="21" r="1"></circle>
              <circle cx="19" cy="21" r="1"></circle>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
            </svg>
            {mounted && cartCount > 0 && (
              <span className={styles.badge}>{cartCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
