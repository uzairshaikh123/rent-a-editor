"use client";

import { Button } from "@/components/ui/button";
import { useCreateConversationMutation } from "@/features/chat/hooks/use-chat";
import { useAuth } from "@/providers/auth-provider";
import { Loader2, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

interface MessageEditorButtonProps extends Omit<ComponentProps<typeof Button>, "onClick"> {
  otherUserId?: string;
  otherUserEmail?: string;
  projectId?: string;
  redirectBase?: string;
  label?: string;
}

export function MessageEditorButton({
  otherUserId,
  otherUserEmail,
  projectId,
  redirectBase = "/creator/chat",
  label = "Message",
  children,
  disabled,
  ...buttonProps
}: MessageEditorButtonProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const startConversation = useCreateConversationMutation();

  const canMessage = !!(otherUserId || otherUserEmail);

  const handleClick = () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=${encodeURIComponent(redirectBase)}`);
      return;
    }
    if (!canMessage) return;

    startConversation.mutate(
      { otherUserId, otherUserEmail, projectId },
      {
        onSuccess: (data) => {
          router.push(`${redirectBase}?conversation=${data.conversationId}`);
        },
      }
    );
  };

  return (
    <Button
      {...buttonProps}
      onClick={handleClick}
      disabled={disabled || startConversation.isPending || !canMessage}
    >
      {startConversation.isPending ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        children ?? (
          <>
            <MessageCircle size={16} /> {label}
          </>
        )
      )}
    </Button>
  );
}
