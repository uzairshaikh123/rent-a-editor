import { cn } from "@/lib/utils/cn";
import styles from "./card.module.scss";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ children, className, hover, glass, ...props }: CardProps) {
  return (
    <div
      className={cn(
        styles.root,
        glass ? styles.glass : styles.defaultBg,
        hover && styles.hover,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
