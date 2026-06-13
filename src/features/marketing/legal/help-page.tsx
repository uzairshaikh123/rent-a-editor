"use client";

import { LegalPageShell } from "@/components/marketing/legal-page-shell";
import { cn } from "@/lib/utils/cn";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./help-page.module.scss";

const FAQ_SECTIONS = [
  {
    title: "Getting started",
    items: [
      {
        q: "How do I hire an editor?",
        a: "Create a creator account, post a project with your brief and budget, then browse proposals from editors or invite editors directly. Accept a rate, pay into escrow, and track delivery on your dashboard.",
      },
      {
        q: "How do I become an editor?",
        a: "Sign up as an editor, complete your portfolio, and submit verification. Once approved, browse the marketplace and send budget proposals on open projects.",
      },
    ],
  },
  {
    title: "Payments & escrow",
    items: [
      {
        q: "How do payments work?",
        a: "Creators pay via PayU into escrow when a contract is signed. Funds are held until you approve the final delivery, then released to the editor.",
      },
      {
        q: "What if I'm not happy with the edit?",
        a: "Request a revision within your project's revision limit. If issues persist, contact support before releasing escrow. See our Refund Policy for dispute steps.",
      },
    ],
  },
  {
    title: "Verification & trust",
    items: [
      {
        q: "What does verified mean?",
        a: "Verified editors completed our onboarding: profile review, portfolio check, niche selection, and skill test submission reviewed by our team.",
      },
      {
        q: "Is my payment safe?",
        a: "Yes — escrow holds funds until you approve delivery. Editors cannot withdraw payment until you release escrow or a dispute is resolved in their favor.",
      },
    ],
  },
  {
    title: "Account & support",
    items: [
      {
        q: "How do I reset my password?",
        a: "Use the login page and contact support@rentaeditor.app if you need account recovery assistance.",
      },
      {
        q: "How do I delete my account?",
        a: "Email support@rentaeditor.app from your registered address. Active projects must be completed or cancelled first.",
      },
    ],
  },
] as const;

export function HelpPage() {
  const [openKey, setOpenKey] = useState<string | null>("0-0");

  return (
    <LegalPageShell
      title="Help Center"
      description="Answers to common questions about hiring editors, getting paid, and using RentaEditor."
    >
      <p className={styles.intro}>
        Can&apos;t find what you need?{" "}
        <Link href="/contact" className={styles.inlineLink}>
          Contact our support team
        </Link>
        .
      </p>

      <div className={styles.sections}>
        {FAQ_SECTIONS.map((section, si) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <ul className={styles.faqList}>
              {section.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                const open = openKey === key;
                return (
                  <li key={key} className={styles.faqItem}>
                    <button
                      type="button"
                      className={styles.faqQuestion}
                      onClick={() => setOpenKey(open ? null : key)}
                      aria-expanded={open}
                    >
                      {item.q}
                      <ChevronDown
                        size={18}
                        className={cn(styles.chevron, open && styles.chevronOpen)}
                      />
                    </button>
                    {open && <p className={styles.faqAnswer}>{item.a}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className={styles.linksRow}>
        <Link href="/refunds" className={styles.resourceLink}>
          Refund & Cancellation Policy
        </Link>
        <Link href="/terms" className={styles.resourceLink}>
          Terms of Service
        </Link>
        <Link href="/privacy" className={styles.resourceLink}>
          Privacy Policy
        </Link>
      </div>
    </LegalPageShell>
  );
}
