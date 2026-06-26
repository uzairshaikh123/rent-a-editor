import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";
import styles from "./brand-logo.module.scss";

export const BRAND_ICON_SRC = "/brand/rent-a-editor-icon.png";
export const BRAND_NAME = "Rent a Editor";
export const BRAND_TAGLINE = "Edit better. Grow faster.";

export type BrandLogoVariant = "navbar" | "sidebar" | "footer" | "auth" | "full";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  href?: string | null;
  className?: string;
  subtitle?: string;
  priority?: boolean;
  onClick?: () => void;
  showWordmark?: boolean;
  showTagline?: boolean;
}

export function BrandLogo({
  variant = "navbar",
  href = "/",
  className,
  subtitle,
  priority,
  onClick,
  showWordmark = variant !== "navbar",
  showTagline = variant === "auth" || variant === "full",
}: BrandLogoProps) {
  const content = (
    <span className={cn(styles.root, styles[variant], className)}>
      <span className={styles.lockup}>
        <span className={styles.iconWrap}>
          <Image
            src={BRAND_ICON_SRC}
            alt=""
            width={842}
            height={558}
            className={styles.icon}
            priority={priority ?? (variant === "navbar" || variant === "auth")}
            unoptimized
            aria-hidden
          />
        </span>
        {(showWordmark || variant === "navbar" || subtitle) && (
          <span className={styles.textBlock}>
            {(showWordmark || variant === "navbar") && (
              <span className={styles.wordmark}>
                <span className={styles.wordmarkRent}>Rent a </span>
                <span className={styles.wordmarkEditor}>Editor</span>
              </span>
            )}
            {subtitle ? <span className={styles.subtitle}>{subtitle}</span> : null}
          </span>
        )}
      </span>
      {showTagline ? <span className={styles.tagline}>{BRAND_TAGLINE}</span> : null}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={styles.link}
        aria-label={`${BRAND_NAME} home`}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return content;
}
