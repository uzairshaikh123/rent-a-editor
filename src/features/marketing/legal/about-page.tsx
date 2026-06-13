import { LegalPageShell, LegalSection } from "@/components/marketing/legal-page-shell";
import Link from "next/link";

export function AboutPage() {
  return (
    <LegalPageShell
      title="About RentaEditor"
      description="We're building India's most trusted marketplace for video editors and the creators who hire them."
    >
      <LegalSection title="Our mission">
        <p>
          RentaEditor connects creators, brands, and agencies with verified mobile
          video editors for Reels, Shorts, YouTube, podcasts, gaming edits, and more.
          We believe great editing should be accessible starting at ₹500 — without
          sacrificing quality or trust.
        </p>
      </LegalSection>

      <LegalSection title="What we do">
        <p>
          Creators post projects with briefs and budgets. Editors propose rates,
          deliver work, and get paid through escrow once deliveries are approved.
          Every editor goes through verification so you hire with confidence.
        </p>
        <ul>
          <li>Verified editor profiles with portfolios and ratings</li>
          <li>Proposal and budget negotiation built into the platform</li>
          <li>Escrow payments via PayU until you approve the final edit</li>
          <li>Revision support and delivery tracking</li>
        </ul>
      </LegalSection>

      <LegalSection title="Who we serve">
        <p>
          Short-form creators, YouTubers, podcasters, D2C brands, agencies, and
          freelance editors across India who want a professional, mobile-first editing
          workflow without endless DMs and payment uncertainty.
        </p>
      </LegalSection>

      <LegalSection title="Get in touch">
        <p>
          Questions, partnerships, or press? Visit our{" "}
          <Link href="/contact">Contact page</Link> or email{" "}
          <a href="mailto:hello@rentaeditor.app">hello@rentaeditor.app</a>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
