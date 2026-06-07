import { EditorShell } from "@/components/layout/editor-shell";

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <EditorShell>{children}</EditorShell>;
}
