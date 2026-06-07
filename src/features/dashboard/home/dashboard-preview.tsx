import styles from "./dashboard-preview.module.scss";

const EDITORS = [
  {
    name: "Aarav Sharma",
    initials: "AS",
    rating: "4.3",
    category: "Shorts",
    price: "₹500",
    avatar: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    thumbs: ["#1e1b4b", "#312e81", "#4c1d95"],
  },
  {
    name: "Kavya",
    initials: "K",
    rating: "4.7",
    category: "Gaming",
    price: "₹750",
    avatar: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    thumbs: ["#831843", "#701a75", "#581c87"],
  },
  {
    name: "Yash",
    initials: "Y",
    rating: "4.5",
    category: "Podcast",
    price: "₹600",
    avatar: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    thumbs: ["#164e63", "#1e3a5f", "#1e1b4b"],
  },
] as const;

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
    </svg>
  );
}

export default function DashboardPreview() {
  return (
    <section className={styles.section} aria-label="Product preview">
      <div className={styles.browser}>
        <div className={styles.toastApproved}>
          <span className={styles.checkIcon}>
            <CheckIcon />
          </span>
          Delivery approved
        </div>

        <div className={styles.chrome}>
          <div className={styles.dots}>
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotYellow}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
          </div>
          <div className={styles.urlBar}>RentaEditor.app/dashboard</div>
        </div>

        <div className={styles.body}>
          <div className={styles.cards}>
            {EDITORS.map((editor) => (
              <article key={editor.name} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div
                    className={styles.avatar}
                    style={{ background: editor.avatar }}
                  >
                    {editor.initials}
                  </div>
                  <div className={styles.cardMeta}>
                    <p className={styles.name}>{editor.name}</p>
                    <p className={styles.rating}>
                      <span className={styles.star} aria-hidden>
                        ★
                      </span>{" "}
                      {editor.rating} · {editor.category}
                    </p>
                  </div>
                </div>

                <div className={styles.thumbnails}>
                  {editor.thumbs.map((color, i) => (
                    <div
                      key={i}
                      className={styles.thumb}
                      style={{ background: `linear-gradient(160deg, ${color}, #0a0a0f)` }}
                    />
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.price}>{editor.price}</span>
                  <button type="button" className={styles.hireBtn}>
                    Hire
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.toastMessage}>
          <div className={styles.messageHeader}>
            <span className={styles.chatIcon}>
              <ChatIcon />
            </span>
            New message from Aanya
          </div>
          <p className={styles.messagePreview}>First cut ready 🔥</p>
        </div>
      </div>
    </section>
  );
}
