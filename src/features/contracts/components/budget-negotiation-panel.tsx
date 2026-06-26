"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/input";
import { DigitalContractCard } from "@/features/contracts/components/digital-contract-card";
import {
  useConfirmBudgetMutation,
  useCounterBudgetMutation,
  useEditorCounterBudgetMutation,
  useProposeBudgetMutation,
  useProjectDealQuery,
  useRejectProposalMutation,
  useSignContractMutation,
} from "@/features/contracts/hooks/use-contracts";
import { useInitiatePaymentMutation } from "@/features/payments/hooks/use-payments";
import type { DealAction } from "@/types";
import { cn } from "@/lib/utils/cn";
import { CheckCircle2, HandCoins, Loader2, Lock, Send, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./budget-negotiation-panel.module.scss";

interface BudgetNegotiationPanelProps {
  projectId: string;
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function actionPending(
  actionId: DealAction["id"],
  mutations: {
    propose: { isPending: boolean };
    counter: { isPending: boolean };
    editorCounter: { isPending: boolean };
    reject: { isPending: boolean };
    confirm: { isPending: boolean };
    sign: { isPending: boolean };
    payment: { isPending: boolean };
  }
) {
  const map: Record<DealAction["id"], boolean> = {
    propose: mutations.propose.isPending,
    counter: mutations.counter.isPending,
    editor_counter: mutations.editorCounter.isPending,
    reject: mutations.reject.isPending,
    accept: mutations.confirm.isPending,
    sign: mutations.sign.isPending,
    block_funds: mutations.payment.isPending,
  };
  return map[actionId] ?? false;
}

export function BudgetNegotiationPanel({ projectId }: BudgetNegotiationPanelProps) {
  const { data: deal, isLoading } = useProjectDealQuery(projectId);
  const propose = useProposeBudgetMutation(projectId);
  const counter = useCounterBudgetMutation(projectId);
  const editorCounter = useEditorCounterBudgetMutation(projectId);
  const reject = useRejectProposalMutation(projectId);
  const confirm = useConfirmBudgetMutation(projectId);
  const signContract = useSignContractMutation(projectId);
  const initiatePayment = useInitiatePaymentMutation(projectId);

  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [guidelinesAccepted, setGuidelinesAccepted] = useState(false);

  useEffect(() => {
    if (deal?.view.defaultAmount != null) {
      setAmount(String(deal.view.defaultAmount));
    }
  }, [deal?.view.defaultAmount, deal?.view.phase, projectId]);

  const mutations = {
    propose,
    counter,
    editorCounter,
    reject,
    confirm,
    sign: signContract,
    payment: initiatePayment,
  };

  if (isLoading) {
    return (
      <Card glass className={styles.loading}>
        <Loader2 size={16} className={styles.spinner} />
        Loading agreement…
      </Card>
    );
  }

  const view = deal?.view;
  if (!view || view.phase === "hidden") return null;

  const contract = deal?.contract ?? null;
  const minAmount = view.minBudget;

  const clearForm = () => {
    setAmount("");
    setMessage("");
  };

  const runAction = (action: DealAction) => {
    switch (action.id) {
      case "propose":
        propose.mutate(
          {
            proposedBudget: Number(amount),
            message: message.trim() || undefined,
          },
          { onSuccess: clearForm }
        );
        break;
      case "counter":
        counter.mutate(
          {
            proposedBudget: Number(amount),
            message: message.trim() || undefined,
          },
          { onSuccess: clearForm }
        );
        break;
      case "editor_counter":
        editorCounter.mutate(
          {
            proposedBudget: Number(amount),
            message: message.trim() || undefined,
          },
          { onSuccess: clearForm }
        );
        break;
      case "reject":
        reject.mutate(
          { message: message.trim() || undefined },
          { onSuccess: clearForm }
        );
        break;
      case "accept":
        confirm.mutate();
        break;
      case "sign":
        signContract.mutate(undefined, {
          onSuccess: () => setGuidelinesAccepted(false),
        });
        break;
      case "block_funds":
        initiatePayment.mutate();
        break;
      default:
        break;
    }
  };

  const amountActions = view.actions.filter((a) => a.requiresAmount);
  const messageOnlyActions = view.actions.filter(
    (a) => a.requiresMessage && !a.requiresAmount
  );
  const submitActions = view.actions.filter((a) => a.id !== "reject");
  const rejectAction = view.actions.find((a) => a.id === "reject");

  const amountValid =
    !amountActions.length ||
    (amount && Number(amount) >= (amountActions[0]?.minAmount ?? minAmount));

  return (
    <div className={styles.stack}>
      {contract && <DigitalContractCard contract={contract} />}

      <Card glass className={styles.negotiationCard}>
        <h3 className={styles.sectionTitle}>{view.title}</h3>
        {view.description && (
          <p className={styles.sectionHint}>{view.description}</p>
        )}
        {view.infoMessage && (
          <p className={styles.waiting}>{view.infoMessage}</p>
        )}

        {view.showBudgetCompare && (
          <div className={styles.budgetCompare}>
            <div className={styles.budgetBox}>
              <p className={styles.budgetBoxLabel}>Posted budget</p>
              <p className={styles.budgetBoxValue}>
                {formatInr(view.postedBudget)}
              </p>
            </div>
            {view.currentOfferAmount != null && (
              <div className={cn(styles.budgetBox, styles.budgetBoxHighlight)}>
                <p className={styles.budgetBoxLabel}>
                  {view.currentOfferLabel ?? "Current offer"}
                </p>
                <p className={styles.budgetBoxValue}>
                  {formatInr(view.currentOfferAmount)}
                </p>
              </div>
            )}
          </div>
        )}

        {view.proposalMessage && (
          <p className={styles.proposalMessage}>{view.proposalMessage}</p>
        )}

        {view.confirmationStatus && (
          <div className={styles.confirmRow}>
            <span
              className={cn(
                styles.confirmPill,
                view.confirmationStatus.editor === "confirmed" &&
                  styles.confirmPillDone
              )}
            >
              Editor{" "}
              {view.confirmationStatus.editor === "confirmed"
                ? "confirmed"
                : "pending"}
            </span>
            <span
              className={cn(
                styles.confirmPill,
                view.confirmationStatus.creator === "confirmed" &&
                  styles.confirmPillDone
              )}
            >
              Creator{" "}
              {view.confirmationStatus.creator === "confirmed"
                ? "confirmed"
                : "pending"}
            </span>
          </div>
        )}

        {view.guidelines && view.guidelines.length > 0 && (
          <>
            <ul className={styles.guidelinesList}>
              {view.guidelines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <label className={styles.guidelinesCheck}>
              <input
                type="checkbox"
                checked={guidelinesAccepted}
                onChange={(e) => setGuidelinesAccepted(e.target.checked)}
              />
              I agree to the platform guidelines and contract terms
            </label>
          </>
        )}

        {(amountActions.length > 0 || messageOnlyActions.length > 0) && (
          <div className={styles.form}>
            {amountActions.length > 0 && (
              <Input
                label={view.amountLabel ?? "Amount (₹)"}
                type="number"
                min={minAmount}
                placeholder={`Minimum ${formatInr(minAmount)}`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            )}
            {(amountActions.length > 0 ||
              amountActions.some((a) => a.requiresMessage) ||
              messageOnlyActions.length > 0 ||
              rejectAction?.requiresMessage) && (
              <Textarea
                label="Message (optional)"
                placeholder="Add a note…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            )}
          </div>
        )}

        <div className={styles.form}>
          {submitActions.map((action) => {
            const pending = actionPending(action.id, mutations);
            const disabled =
              pending ||
              (action.id === "sign" && !guidelinesAccepted) ||
              (action.requiresAmount && !amountValid);

            return (
              <Button
                key={action.id}
                className={
                  action.id === "accept" || action.id === "block_funds"
                    ? styles.acceptBtn
                    : action.id === "propose"
                      ? styles.submitBtn
                      : styles.actionBtn
                }
                variant={
                  action.id === "counter" ||
                  action.id === "editor_counter" ||
                  action.id === "reject"
                    ? "outline"
                    : undefined
                }
                onClick={() => runAction(action)}
                disabled={disabled}
              >
                {pending ? (
                  <Loader2 size={16} className={styles.spinner} />
                ) : action.id === "accept" ? (
                  <CheckCircle2 size={16} />
                ) : action.id === "block_funds" ? (
                  <HandCoins size={16} />
                ) : action.id === "propose" ? (
                  <Send size={16} />
                ) : action.id === "sign" ? (
                  <CheckCircle2 size={16} />
                ) : null}
                {action.label}
              </Button>
            );
          })}

          {rejectAction && (
            <Button
              variant="outline"
              className={styles.rejectBtn}
              onClick={() => runAction(rejectAction)}
              disabled={actionPending("reject", mutations)}
            >
              {actionPending("reject", mutations) ? (
                <Loader2 size={16} className={styles.spinner} />
              ) : (
                <XCircle size={16} />
              )}
              {rejectAction.label}
            </Button>
          )}
        </div>

        {view.phase === "escrow_held" && contract && (
          <p className={styles.heldNote}>
            <Lock size={14} /> {formatInr(contract.heldAmount)} is held in
            escrow until delivery is approved.
          </p>
        )}

        {view.phase === "escrow_released" && contract?.fundsReleasedAt && (
          <p className={styles.releasedNote}>
            <CheckCircle2 size={14} /> Payment released on{" "}
            {new Date(contract.fundsReleasedAt).toLocaleString()}
          </p>
        )}
      </Card>
    </div>
  );
}
