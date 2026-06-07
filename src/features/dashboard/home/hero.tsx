import Link from "next/link";
import styles from "./home.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.badge}>
        <span className={styles.badgeDot} aria-hidden />
        1,200+ editors live now
      </div>

      <h1 className={styles.title}>Hire Verified Video Editors</h1>

      <p className={styles.price}>Starting at ₹500</p>

      <p className={styles.description}>
        Connect with skilled mobile editors for Reels, Shorts, YouTube videos,
        podcasts, gaming edits, and more.
      </p>

      <div className={styles.ctaRow}>
        <Link href="/signup" className={styles.ctaPrimary}>
          Hire an Editor
        </Link>
        <Link href="/signup" className={styles.ctaOutline}>
          Become an Editor
        </Link>
      </div>
    </section>
  );
}
