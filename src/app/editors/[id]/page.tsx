import { EditorPublicProfile } from "@/features/marketing/editors/editor-public-profile";

export default async function EditorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditorPublicProfile editorId={id} />;
}
