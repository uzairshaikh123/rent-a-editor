"use client";

import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import type { ProjectContract } from "@/types";
import { FileText, IndianRupee, Shield } from "lucide-react";
import styles from "./digital-contract-card.module.scss";

interface DigitalContractCardProps {
  contract: ProjectContract;
}

export function DigitalContractCard({ contract }: DigitalContractCardProps) {
  const escrowVariant =
    contract.escrowStatus === "held"
      ? "purple"
      : contract.escrowStatus === "released"
        ? "success"
        : contract.escrowStatus === "awaiting_hold"
          ? "warning"
          : "default";

  const statusLabel =
    contract.contractStatus === "pending_signatures"
      ? "Awaiting signatures"
      : contract.escrowStatus.replace(/_/g, " ");

  return (
    <Card glass className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <FileText size={20} />
        </div>
        <div>
          <h3 className={styles.title}>Digital contract</h3>
          <p className={styles.subtitle}>
            Binding agreement between creator and editor
          </p>
        </div>
        <StatusBadge label={statusLabel} variant={escrowVariant} />
      </div>

      <div className={styles.parties}>
        <div className={styles.party}>
          <p className={styles.partyRole}>Creator</p>
          <p className={styles.partyName}>{contract.creatorName}</p>
          <p className={styles.partyEmail}>{contract.creatorEmail}</p>
          <p className={styles.signed}>
            {contract.creatorSignedAt
              ? `Signed ${new Date(contract.creatorSignedAt).toLocaleDateString()}`
              : "Signature pending"}
          </p>
        </div>
        <div className={styles.divider} />
        <div className={styles.party}>
          <p className={styles.partyRole}>Editor</p>
          <p className={styles.partyName}>{contract.editorName}</p>
          <p className={styles.partyEmail}>{contract.editorEmail}</p>
          <p className={styles.signed}>
            {contract.editorSignedAt
              ? `Signed ${new Date(contract.editorSignedAt).toLocaleDateString()}`
              : "Signature pending"}
          </p>
        </div>
      </div>

      <div className={styles.workBlock}>
        <p className={styles.workLabel}>Scope of work</p>
        <p className={styles.workTitle}>{contract.workTitle}</p>
        <p className={styles.workDesc}>{contract.workDescription}</p>
      </div>

      <div className={styles.priceRow}>
        <div>
          <p className={styles.priceLabel}>Agreed price</p>
          <p className={styles.price}>
            <IndianRupee size={16} />
            {contract.agreedBudget.toLocaleString("en-IN")}
          </p>
          {contract.originalBudget !== contract.agreedBudget && (
            <p className={styles.originalPrice}>
              Originally posted at ₹{contract.originalBudget.toLocaleString("en-IN")}
            </p>
          )}
        </div>
        <div className={styles.escrowBlock}>
          <Shield size={18} className={styles.escrowIcon} />
          <div>
            <p className={styles.escrowLabel}>Escrow</p>
            <p className={styles.escrowAmount}>
              ₹{contract.heldAmount.toLocaleString("en-IN")}
              {contract.escrowStatus === "held" && " locked"}
              {contract.escrowStatus === "released" && " released"}
              {contract.escrowStatus === "awaiting_hold" && " ready to block"}
              {contract.escrowStatus === "none" && " pending signatures"}
            </p>
          </div>
        </div>
      </div>

      <p className={styles.contractId}>Contract ID: {contract.id}</p>
    </Card>
  );
}
