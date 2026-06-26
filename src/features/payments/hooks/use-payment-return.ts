"use client";

import { paymentsApi } from "@/features/payments/api/payments.api";
import { contractQueryKeys } from "@/features/contracts/constants/query-keys";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type PaymentBannerKind = "verifying" | "success" | "failed" | "error" | "cancelled";

export type PaymentBanner = {
  kind: PaymentBannerKind;
  message: string;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function usePaymentReturn(projectId: string) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const handledRef = useRef<string | null>(null);
  const [banner, setBanner] = useState<PaymentBanner | null>(null);

  useEffect(() => {
    const payment = searchParams.get("payment");
    const txnid = searchParams.get("txnid");
    const key = `${payment ?? ""}:${txnid ?? ""}`;

    if (!payment && !txnid) return;
    if (handledRef.current === key) return;
    handledRef.current = key;

    const cleanUrl = () => {
      router.replace(`/creator/projects/${projectId}`, { scroll: false });
    };

    const refreshDeal = () => {
      queryClient.invalidateQueries({ queryKey: contractQueryKeys.deal(projectId) });
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.detail(projectId) });
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
    };

    async function resolve() {
      if (payment === "cancelled") {
        setBanner({ kind: "cancelled", message: "Payment cancelled." });
        cleanUrl();
        return;
      }

      if (!txnid) {
        if (payment === "success") {
          setBanner({
            kind: "success",
            message: "Payment secured — funds are held in escrow. Your editor can start work.",
          });
        } else if (payment === "failed") {
          setBanner({ kind: "failed", message: "Payment failed. Please try again." });
        } else if (payment === "error") {
          setBanner({
            kind: "error",
            message: "We could not confirm your payment. If PayU charged you, contact support with your transaction ID.",
          });
        }
        cleanUrl();
        refreshDeal();
        return;
      }

      setBanner({ kind: "verifying", message: "Confirming your payment…" });

      let status = await paymentsApi.getStatus(txnid).catch(() => null);

      if (status && status.projectId !== projectId) {
        setBanner({
          kind: "error",
          message: "Payment transaction does not match this project.",
        });
        cleanUrl();
        return;
      }

      if (status?.status === "pending" && payment === "success") {
        for (let i = 0; i < 3; i += 1) {
          await sleep(1500);
          status = await paymentsApi.getStatus(txnid).catch(() => null);
          if (status?.status !== "pending") break;
        }
      }

      if (status?.status === "pending" && payment === "success") {
        const reconciled = await paymentsApi.reconcile(txnid).catch(() => null);
        if (reconciled?.status === "success" || reconciled?.success) {
          status = { ...status, status: "success" as const };
        } else if (reconciled?.status === "failed") {
          status = { ...status, status: "failed" as const };
        }
      }

      refreshDeal();

      if (status?.status === "success") {
        setBanner({
          kind: "success",
          message: `Payment secured — ₹${status.amount.toLocaleString("en-IN")} is held in escrow. Your editor can start work.`,
        });
      } else if (status?.status === "failed" || payment === "failed") {
        setBanner({
          kind: "failed",
          message: "Payment failed. Please try blocking funds again.",
        });
      } else if (payment === "error") {
        setBanner({
          kind: "error",
          message:
            "Payment could not be confirmed automatically. If PayU sent a success email, wait a moment and refresh — or try again.",
        });
      } else if (payment === "success") {
        setBanner({
          kind: "success",
          message: "Payment received — updating your project status…",
        });
        refreshDeal();
      }

      cleanUrl();
    }

    void resolve();
  }, [searchParams, projectId, queryClient, router]);

  return banner;
}
