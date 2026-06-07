import { CreatorShell } from "@/components/layout/creator-shell";

export default function CreatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CreatorShell>{children}</CreatorShell>;
}
