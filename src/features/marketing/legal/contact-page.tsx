"use client";

import { LegalPageShell } from "@/components/marketing/legal-page-shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./contact-page.module.scss";

const TOPICS = [
  "General inquiry",
  "Creator support",
  "Editor support",
  "Payments & escrow",
  "Verification",
  "Partnerships",
  "Report an issue",
] as const;

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  }>({
    name: "",
    email: "",
    topic: TOPICS[0],
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`RentaEditor — ${form.topic}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\n\n${form.message}`
    );
    window.location.href = `mailto:support@rentaeditor.app?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <LegalPageShell
      title="Contact us"
      description="We're here to help creators, editors, and partners. We typically respond within one business day."
    >
      <div className={styles.layout}>
        <div className={styles.infoCard}>
          <h2 className={styles.infoTitle}>Reach us directly</h2>
          <ul className={styles.infoList}>
            <li>
              <Mail size={18} className={styles.infoIcon} />
              <div>
                <p className={styles.infoLabel}>Email</p>
                <a href="mailto:support@rentaeditor.app" className={styles.infoValue}>
                  support@rentaeditor.app
                </a>
              </div>
            </li>
            <li>
              <MessageCircle size={18} className={styles.infoIcon} />
              <div>
                <p className={styles.infoLabel}>Help center</p>
                <Link href="/help" className={styles.infoValue}>
                  Browse FAQs & guides
                </Link>
              </div>
            </li>
            <li>
              <MapPin size={18} className={styles.infoIcon} />
              <div>
                <p className={styles.infoLabel}>Registered office</p>
                <p className={styles.infoValueMuted}>
                  Bengaluru, Karnataka, India
                </p>
              </div>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <h2 className={styles.formTitle}>Send a message</h2>
          {submitted ? (
            <p className={styles.success}>
              Thanks — your email client should open with your message ready to send.
              If it didn&apos;t, email us at support@rentaeditor.app.
            </p>
          ) : (
            <>
              <label className={styles.field}>
                <span>Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span>Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span>Topic</span>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className={cn(styles.input, styles.select)}
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help?"
                  className={cn(styles.input, styles.textarea)}
                />
              </label>
              <Button type="submit" className={styles.submitBtn}>
                Send message
              </Button>
            </>
          )}
        </form>
      </div>
    </LegalPageShell>
  );
}
