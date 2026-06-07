import Navbar from "./navbar";
import Hero from "./hero";
import DashboardPreview from "./dashboard-preview";
import Stats from "./stats";
import styles from "./home.module.scss";

export default function Home() {
  return (
    <div className={styles.landing}>
      <Navbar />
      <div className={styles.content}>
        <Hero />
        <DashboardPreview />
        <Stats />
      </div>
    </div>
  );
}
