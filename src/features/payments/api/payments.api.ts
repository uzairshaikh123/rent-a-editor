import { apiFetch } from "@/lib/api/client";

export type PaymentInitiateResponse =
  | {
      mode: "mock";
      txnid: string;
      amount: number;
      mockCheckoutUrl: string;
      redirectUrl: string;
    }
  | {
      mode: "payu";
      txnid: string;
      amount: number;
      actionUrl: string;
      params: Record<string, string>;
      redirectUrl: string;
    };

export const paymentsApi = {
  initiate: (projectId: string) =>
    apiFetch<PaymentInitiateResponse>(`/payments/projects/${projectId}/initiate`, {
      method: "POST",
      body: JSON.stringify({}),
    }),

  getStatus: (txnid: string) =>
    apiFetch<{
      txnid: string;
      projectId: string;
      amount: number;
      status: "pending" | "success" | "failed";
      completedAt?: string;
    }>(`/payments/status/${txnid}`),

  reconcile: (txnid: string) =>
    apiFetch<{
      success: boolean;
      txnid: string;
      projectId: string;
      status: "pending" | "success" | "failed";
      alreadyProcessed?: boolean;
    }>(`/payments/reconcile/${txnid}`, {
      method: "POST",
      body: JSON.stringify({}),
    }),
};

/** Redirect to PayU or mock checkout */
export function redirectToPaymentCheckout(data: PaymentInitiateResponse) {
  if (data.mode === "mock") {
    window.location.href = data.mockCheckoutUrl;
    return;
  }

  const form = document.createElement("form");
  form.method = "POST";
  form.action = data.actionUrl;

  for (const [key, value] of Object.entries(data.params)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
}
