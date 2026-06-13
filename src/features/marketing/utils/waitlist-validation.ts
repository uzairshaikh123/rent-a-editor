const DISPOSABLE_DOMAINS = new Set([
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "yopmail.pp.ua",
  "yopmail.ws",
  "yopmail.org",
  "cool.fr.nf",
  "jetable.fr.nf",
  "guerrillamail.com",
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "trashmail.com",
  "getnada.com",
  "maildrop.cc",
  "throwaway.email",
]);

export function getEmailDomain(email: string) {
  const normalized = email.toLowerCase().trim();
  const at = normalized.lastIndexOf("@");
  if (at < 1) return "";
  return normalized.slice(at + 1);
}

export function isDisposableEmail(email: string) {
  const domain = getEmailDomain(email);
  if (!domain) return false;
  if (DISPOSABLE_DOMAINS.has(domain)) return true;
  if (domain.includes("yopmail")) return true;
  if (domain.endsWith(".fr.nf") || domain.endsWith(".nq.pl")) return true;
  return false;
}

export const DISPOSABLE_EMAIL_MESSAGE =
  "Disposable email addresses are not allowed. Please use a permanent email.";

export const DUPLICATE_WAITLIST_MESSAGE =
  "This email is already on the waitlist.";

export function formatWaitlistError(error: { message: string; code?: string }) {
  if (error.code === "CONFLICT") return DUPLICATE_WAITLIST_MESSAGE;
  if (error.code === "BAD_REQUEST" && error.message.toLowerCase().includes("disposable")) {
    return DISPOSABLE_EMAIL_MESSAGE;
  }
  if (error.code === "VALIDATION_ERROR") return error.message;
  return error.message;
}
