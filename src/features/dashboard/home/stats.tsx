import styles from "./stats.module.scss";

const STATS = [
  { value: "500+", label: "Creators" },
  { value: "1,200+", label: "Verified Editors" },
  { value: "10,000+", label: "Videos Delivered" },
  { value: "99%", label: "Satisfaction" },
] as const;

export default function Stats() {
  return (
    <section className={styles.section} aria-label="Platform statistics">
      <div className={styles.grid}>
        {STATS.map(({ value, label }) => (
          <div key={label} className={styles.item}>
            <p className={styles.value}>{value}</p>
            <p className={styles.label}>{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
