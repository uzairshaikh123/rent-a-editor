"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { editorPayoutsApi } from "@/features/editor/api/editor-payouts.api";
import {
  addBankAccount,
  getBankAccounts,
  getEditorProfile,
  removeBankAccount,
  setPrimaryBankAccount,
  updateBankAccount,
} from "@/lib/storage/editor";
import type { BankAccount } from "@/types";
import { cn } from "@/lib/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  IndianRupee,
  Landmark,
  Lock,
  Pencil,
  Plus,
  ShieldCheck,
  Star,
  Trash2,
  Wallet,
  X,
} from "lucide-react";
import { useState } from "react";
import styles from "./payouts-panel.module.scss";

const EMPTY_FORM = {
  accountHolder: "",
  bankName: "",
  accountNumber: "",
  confirmAccountNumber: "",
  ifsc: "",
  upiId: "",
};

type EditForm = {
  accountHolder: string;
  bankName: string;
  ifsc: string;
  upiId: string;
};

function maskAccount(num: string) {
  if (num.length <= 4) return num;
  return `•••• ${num.slice(-4)}`;
}

function toEditForm(account: BankAccount): EditForm {
  return {
    accountHolder: account.accountHolder,
    bankName: account.bankName,
    ifsc: account.ifsc,
    upiId: account.upiId ?? "",
  };
}

export function PayoutsPanel() {
  const { data: payouts } = useQuery({
    queryKey: ["editor", "payouts"],
    queryFn: () => editorPayoutsApi.getPayouts(),
  });
  const profile = getEditorProfile();
  const [accounts, setAccounts] = useState<BankAccount[]>(() => getBankAccounts());
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(accounts.length === 0);
  const [saved, setSaved] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditForm | null>(null);
  const [editSaved, setEditSaved] = useState(false);

  const primary = accounts.find((a) => a.isPrimary) ?? accounts[0];
  const fallbackCount = accounts.filter((a) => !a.isPrimary).length;

  const refreshAccounts = () => setAccounts(getBankAccounts());

  const accountsMatch =
    form.accountNumber.trim() &&
    form.accountNumber.trim() === form.confirmAccountNumber.trim();

  const handleAdd = () => {
    if (
      !form.accountHolder.trim() ||
      !form.bankName.trim() ||
      !form.accountNumber.trim() ||
      !form.ifsc.trim() ||
      !accountsMatch
    ) {
      return;
    }
    addBankAccount({
      accountHolder: form.accountHolder.trim(),
      bankName: form.bankName.trim(),
      accountNumber: form.accountNumber.trim(),
      ifsc: form.ifsc.trim().toUpperCase(),
      upiId: form.upiId.trim() || undefined,
    });
    refreshAccounts();
    setForm(EMPTY_FORM);
    setShowForm(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const startEdit = (account: BankAccount) => {
    setEditingId(account.id);
    setEditForm(toEditForm(account));
    setEditSaved(false);
    setShowForm(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
    setEditSaved(false);
  };

  const handleSaveEdit = () => {
    if (!editingId || !editForm) return;
    if (
      !editForm.accountHolder.trim() ||
      !editForm.bankName.trim() ||
      !editForm.ifsc.trim()
    ) {
      return;
    }
    updateBankAccount(editingId, {
      accountHolder: editForm.accountHolder,
      bankName: editForm.bankName,
      ifsc: editForm.ifsc,
      upiId: editForm.upiId || undefined,
    });
    refreshAccounts();
    setEditSaved(true);
    setTimeout(() => {
      cancelEdit();
    }, 1000);
  };

  const handleSetPrimary = (id: string) => {
    setPrimaryBankAccount(id);
    refreshAccounts();
  };

  const handleRemove = (id: string) => {
    if (editingId === id) cancelEdit();
    removeBankAccount(id);
    refreshAccounts();
    if (getBankAccounts().length === 0) {
      setShowForm(true);
    }
  };

  return (
    <div>
      <PageHeader
        title="Earnings & payouts"
        description="Add multiple bank accounts. One primary receives payouts; others are used if the primary fails."
      />

      <div className={styles.statsRow}>
        <StatCard
          label="Total earnings"
          value={`₹${(payouts?.totalEarnings ?? profile.totalEarnings).toLocaleString("en-IN")}`}
          icon={IndianRupee}
          trend="Lifetime"
        />
        <StatCard
          label="Completed projects"
          value={String(profile.completedProjects)}
          icon={Wallet}
        />
        <StatCard
          label="Payout accounts"
          value={
            accounts.length === 0
              ? "None"
              : `${accounts.length} linked${fallbackCount > 0 ? ` · ${fallbackCount} backup` : ""}`
          }
          icon={accounts.length > 0 ? CheckCircle2 : Landmark}
        />
      </div>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          {accounts.length > 0 && (
            <div className={styles.accountsSection}>
              <div className={styles.accountsHeader}>
                <h3 className={styles.accountsTitle}>Your bank accounts</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className={styles.addAnotherBtn}
                  onClick={() => {
                    cancelEdit();
                    setShowForm((v) => !v);
                  }}
                >
                  <Plus size={14} />
                  {showForm ? "Cancel" : "Add account"}
                </Button>
              </div>

              <div className={styles.accountsList}>
                <AnimatePresence>
                  {accounts.map((account, i) => (
                    <motion.div
                      key={account.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Card
                        glass
                        className={cn(
                          styles.accountCard,
                          account.isPrimary && styles.accountCardPrimary,
                          editingId === account.id && styles.accountCardEditing
                        )}
                      >
                        {editingId === account.id && editForm ? (
                          <div className={styles.editForm}>
                            <div className={styles.editFormHeader}>
                              <h4 className={styles.editFormTitle}>Edit bank account</h4>
                              <button
                                type="button"
                                onClick={cancelEdit}
                                className={styles.editCloseBtn}
                                aria-label="Cancel edit"
                              >
                                <X size={16} />
                              </button>
                            </div>

                            <Input
                              label="Account holder name"
                              value={editForm.accountHolder}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  accountHolder: e.target.value,
                                })
                              }
                            />
                            <Input
                              label="Bank name"
                              value={editForm.bankName}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  bankName: e.target.value,
                                })
                              }
                            />

                            <div className={styles.readOnlyField}>
                              <label className={styles.readOnlyLabel}>
                                Account number
                              </label>
                              <div className={styles.readOnlyValue}>
                                <Lock size={14} className={styles.readOnlyIcon} />
                                <span>{maskAccount(account.accountNumber)}</span>
                              </div>
                              <p className={styles.readOnlyHint}>
                                Account number cannot be changed. Remove and add a
                                new account to use a different number.
                              </p>
                            </div>

                            <Input
                              label="IFSC code"
                              value={editForm.ifsc}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  ifsc: e.target.value.toUpperCase(),
                                })
                              }
                            />
                            <Input
                              label="UPI ID (optional)"
                              placeholder="name@upi"
                              value={editForm.upiId}
                              onChange={(e) =>
                                setEditForm({ ...editForm, upiId: e.target.value })
                              }
                            />

                            <div className={styles.editActions}>
                              <Button variant="outline" onClick={cancelEdit}>
                                Cancel
                              </Button>
                              <Button
                                className={styles.saveEditBtn}
                                onClick={handleSaveEdit}
                              >
                                {editSaved ? (
                                  <>
                                    <CheckCircle2 size={16} /> Saved
                                  </>
                                ) : (
                                  "Save changes"
                                )}
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className={styles.accountCardTop}>
                              <div className={styles.accountCardIcon}>
                                <Landmark size={18} />
                              </div>
                              <div className={styles.accountCardInfo}>
                                <div className={styles.accountCardNameRow}>
                                  <p className={styles.accountBankName}>
                                    {account.bankName}
                                  </p>
                                  {account.isPrimary ? (
                                    <span className={styles.primaryBadge}>
                                      <Star size={10} />
                                      Primary
                                    </span>
                                  ) : (
                                    <span className={styles.fallbackBadge}>
                                      Backup
                                    </span>
                                  )}
                                </div>
                                <p className={styles.accountHolder}>
                                  {account.accountHolder}
                                </p>
                                <p className={styles.accountMasked}>
                                  {maskAccount(account.accountNumber)} · {account.ifsc}
                                </p>
                                {account.upiId && (
                                  <p className={styles.accountUpi}>
                                    UPI: {account.upiId}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className={styles.accountActions}>
                              <Button
                                variant="outline"
                                size="sm"
                                className={styles.editBtn}
                                onClick={() => startEdit(account)}
                              >
                                <Pencil size={14} />
                                Edit
                              </Button>
                              {!account.isPrimary && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className={styles.setPrimaryBtn}
                                  onClick={() => handleSetPrimary(account.id)}
                                >
                                  <Star size={14} />
                                  Set as primary
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                className={styles.removeBtn}
                                onClick={() => handleRemove(account.id)}
                              >
                                <Trash2 size={14} />
                                Remove
                              </Button>
                            </div>
                          </>
                        )}
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {primary && (
                <p className={styles.primaryNote}>
                  Payouts go to <strong>{primary.bankName}</strong> first. If that
                  transfer fails, we automatically retry your backup account
                  {fallbackCount > 0 ? "s" : ""}.
                </p>
              )}
            </div>
          )}

          {(showForm || accounts.length === 0) && (
            <Card glass className={styles.formCard}>
              <div className={styles.formHeader}>
                <div className={styles.formIcon}>
                  <Building2 size={20} />
                </div>
                <div>
                  <h3 className={styles.formTitle}>
                    {accounts.length === 0
                      ? "Connect bank account"
                      : "Add another bank account"}
                  </h3>
                  <p className={styles.formHint}>
                    {accounts.length === 0
                      ? "Your first account becomes primary automatically."
                      : "New accounts are added as backup until you set one as primary."}
                  </p>
                </div>
              </div>

              <div className={styles.formFields}>
                <Input
                  label="Account holder name"
                  placeholder="As per bank records"
                  value={form.accountHolder}
                  onChange={(e) =>
                    setForm({ ...form, accountHolder: e.target.value })
                  }
                />
                <Input
                  label="Bank name"
                  placeholder="e.g. HDFC Bank, SBI, ICICI"
                  value={form.bankName}
                  onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                />
                <div className={styles.formRow}>
                  <Input
                    label="Bank account number"
                    placeholder="Enter account number"
                    value={form.accountNumber}
                    onChange={(e) =>
                      setForm({ ...form, accountNumber: e.target.value })
                    }
                  />
                  <Input
                    label="Confirm bank account number"
                    placeholder="Re-enter account number"
                    value={form.confirmAccountNumber}
                    onChange={(e) =>
                      setForm({ ...form, confirmAccountNumber: e.target.value })
                    }
                    error={
                      form.confirmAccountNumber.trim() && !accountsMatch
                        ? "Account numbers do not match"
                        : undefined
                    }
                  />
                </div>
                <Input
                  label="IFSC code"
                  placeholder="e.g. HDFC0001234"
                  value={form.ifsc}
                  onChange={(e) =>
                    setForm({ ...form, ifsc: e.target.value.toUpperCase() })
                  }
                />
                <Input
                  label="UPI ID (optional)"
                  placeholder="name@upi for faster payouts"
                  value={form.upiId}
                  onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                />
                <Button
                  className={styles.connectBtn}
                  onClick={handleAdd}
                  disabled={!accountsMatch}
                >
                  {saved ? (
                    <>
                      <CheckCircle2 size={16} /> Account added
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      {accounts.length === 0
                        ? "Connect bank account"
                        : "Add backup account"}
                    </>
                  )}
                </Button>
              </div>
            </Card>
          )}
        </div>

        <Card glass className={styles.infoCard}>
          <h3 className={styles.infoTitle}>How payouts work</h3>
          <ol className={styles.steps}>
            <li>
              <span className={styles.stepNum}>1</span>
              <span>Submit your delivery link when a project is complete.</span>
            </li>
            <li>
              <span className={styles.stepNum}>2</span>
              <span>Creator reviews and approves your edit.</span>
            </li>
            <li>
              <span className={styles.stepNum}>3</span>
              <span>
                Payment is sent to your <strong>primary</strong> bank account.
              </span>
            </li>
            <li>
              <span className={styles.stepNum}>4</span>
              <span>
                If the primary transfer fails, we retry using your backup
                accounts in order.
              </span>
            </li>
          </ol>
          <div className={styles.secureNote}>
            <ShieldCheck size={16} />
            <p>
              Keep at least one backup account linked so payouts aren&apos;t delayed
              by a single bank failure.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
