import { LegalPageShell, LegalSection } from "@/components/marketing/legal-page-shell";
import Link from "next/link";

export function CookiesPage() {
  return (
    <LegalPageShell
      title="Cookie Policy"
      description="How RentaEditor uses cookies and similar technologies."
    >
      <LegalSection title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a website.
          They help us keep you signed in, remember preferences, and understand how
          the platform is used.
        </p>
      </LegalSection>

      <LegalSection title="2. Cookies we use">
        <ul>
          <li>
            <strong>Essential cookies</strong> — required for authentication, security,
            and session management (e.g., access and refresh tokens).
          </li>
          <li>
            <strong>Preference cookies</strong> — remember settings such as guest auth
            cache and UI preferences stored locally.
          </li>
          <li>
            <strong>Analytics cookies</strong> — help us measure traffic and improve
            performance (only if enabled).
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Third-party cookies">
        <p>
          Payment processing through PayU may set cookies during checkout. We do not
          control third-party cookies; refer to PayU&apos;s privacy documentation for
          details.
        </p>
      </LegalSection>

      <LegalSection title="4. Local storage">
        <p>
          We also use browser local storage for cached profile data, favorites, and
          session state so the app loads faster. This is similar to cookies but stored
          only on your device.
        </p>
      </LegalSection>

      <LegalSection title="5. Your choices">
        <p>
          You can block or delete cookies in your browser settings. Disabling essential
          cookies may prevent you from signing in or using core features.
        </p>
      </LegalSection>

      <LegalSection title="6. More information">
        <p>
          See our <Link href="/privacy">Privacy Policy</Link> or contact{" "}
          <a href="mailto:privacy@rentaeditor.app">privacy@rentaeditor.app</a>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
