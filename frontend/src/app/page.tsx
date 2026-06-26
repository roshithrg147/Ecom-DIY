import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={`container animate-fade-in ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <h1>Experience the Future of Tech</h1>
            <p>
              Discover premium gadgets, cutting-edge hardware, and exclusive accessories designed to elevate your lifestyle.
            </p>
            <div className={styles.actions}>
              <Link href="/products" className="btn-primary">
                Shop Now
              </Link>
              <Link href="/categories" className={styles.btnSecondary}>
                Explore Categories
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.mockupContainer}>
              <div className={`${styles.mockupCard} glass-panel`}>
                <div className={styles.mockupImgPlaceholder}></div>
                <div className={styles.mockupDetails}>
                  <div className={styles.mockupTitle}>Quantum Pro Headset</div>
                  <div className={styles.mockupPrice}>$299.00</div>
                </div>
              </div>
              <div className={`${styles.mockupCard} ${styles.mockupCardSmall} glass-panel`}>
                <div className={styles.mockupImgPlaceholderSmall}></div>
                <div className={styles.mockupDetails}>
                  <div className={styles.mockupTitle}>Smart Watch X</div>
                  <div className={styles.mockupPrice}>$199.00</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.features}`}>
        <div className={styles.featureGrid}>
          <div className={`${styles.featureCard} glass-panel`}>
            <h3>Next-Gen Performance</h3>
            <p>Hand-picked hardware for creators and professionals.</p>
          </div>
          <div className={`${styles.featureCard} glass-panel`}>
            <h3>Global Edge Delivery</h3>
            <p>Lightning-fast shopping experience, anywhere in the world.</p>
          </div>
          <div className={`${styles.featureCard} glass-panel`}>
            <h3>Secure Checkout</h3>
            <p>Enterprise-grade security for peace of mind.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
