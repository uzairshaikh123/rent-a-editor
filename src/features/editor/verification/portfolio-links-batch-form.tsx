"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createPortfolioBatchSchema,
  portfolioBatchSchema,
  requiredLabel,
  REQUIRED_PORTFOLIO_COUNT,
  type PortfolioBatchFormValues,
} from "@/features/editor/verification/verification-schema";
import type { PortfolioItem } from "@/types";
import { yupResolver } from "@hookform/resolvers/yup";
import { Loader2 } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import {
  Controller,
  type FieldErrors,
  useFieldArray,
  useForm,
  useFormState,
} from "react-hook-form";
import styles from "./portfolio-links-batch-form.module.scss";

function emptySlot() {
  return { id: undefined as string | undefined, title: "", url: "" };
}

function slotsFromItems(items: PortfolioItem[], count = REQUIRED_PORTFOLIO_COUNT) {
  return Array.from({ length: count }, (_, i) => {
    const item = items[i];
    return item
      ? { id: item.id, title: item.title, url: item.url }
      : emptySlot();
  });
}

function portfolioItemsKey(items: PortfolioItem[], count: number) {
  return `${count}:${items
    .slice(0, count)
    .map((item) => `${item.id ?? ""}|${item.title}|${item.url}`)
    .join(";;")}`;
}

function getItemFieldError(
  errors: FieldErrors<PortfolioBatchFormValues>,
  index: number,
  field: "title" | "url"
): string | undefined {
  const items = errors.items;
  if (!items) return undefined;

  if (Array.isArray(items)) {
    return items[index]?.[field]?.message;
  }

  const record = items as Record<
    number,
    { title?: { message?: string }; url?: { message?: string } }
  >;
  return record[index]?.[field]?.message;
}

interface PortfolioLinksBatchFormProps {
  portfolioItems: PortfolioItem[];
  slotCount?: number;
  busy?: boolean;
  submitLabel?: string;
  onBack?: () => void;
  onSubmit: (items: PortfolioBatchFormValues["items"]) => void | Promise<void>;
}

export function PortfolioLinksBatchForm({
  portfolioItems,
  slotCount = REQUIRED_PORTFOLIO_COUNT,
  busy = false,
  submitLabel = "Save & continue",
  onBack,
  onSubmit,
}: PortfolioLinksBatchFormProps) {
  const schema = useMemo(
    () =>
      slotCount === REQUIRED_PORTFOLIO_COUNT
        ? portfolioBatchSchema
        : createPortfolioBatchSchema(slotCount),
    [slotCount]
  );

  const initialSlots = useMemo(
    () => slotsFromItems(portfolioItems, slotCount),
    [portfolioItems, slotCount]
  );

  const form = useForm<PortfolioBatchFormValues>({
    resolver: yupResolver(schema),
    defaultValues: { items: initialSlots },
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const { control, handleSubmit, reset } = form;
  const { errors } = useFormState({ control });
  const { fields } = useFieldArray({ control, name: "items" });

  const syncedKeyRef = useRef(portfolioItemsKey(portfolioItems, slotCount));

  useEffect(() => {
    const nextKey = portfolioItemsKey(portfolioItems, slotCount);
    if (syncedKeyRef.current === nextKey) return;
    syncedKeyRef.current = nextKey;
    reset({ items: slotsFromItems(portfolioItems, slotCount) });
  }, [portfolioItems, slotCount, reset]);

  const handleSubmitForm = handleSubmit((values) => onSubmit(values.items));

  const itemsError =
    typeof errors.items?.message === "string" ? errors.items.message : undefined;

  return (
    <form className={styles.form} onSubmit={handleSubmitForm} noValidate>
      <p className={styles.hint}>
        Fill in all {slotCount} links below — edit any time before continuing. Google Drive
        links preferred.
      </p>

      <div className={styles.slots}>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.slot}>
            <p className={styles.slotLabel}>Project {index + 1}</p>
            <Controller
              control={control}
              name={`items.${index}.id`}
              render={({ field: idField }) => (
                <input type="hidden" {...idField} value={idField.value ?? ""} />
              )}
            />
            <Controller
              control={control}
              name={`items.${index}.title`}
              render={({ field: titleField }) => (
                <Input
                  label={requiredLabel("Title")}
                  placeholder="e.g. Travel vlog reel edit"
                  error={getItemFieldError(errors, index, "title")}
                  {...titleField}
                />
              )}
            />
            <Controller
              control={control}
              name={`items.${index}.url`}
              render={({ field: urlField }) => (
                <Input
                  label={requiredLabel("Google Drive / video link")}
                  placeholder="https://drive.google.com/..."
                  error={getItemFieldError(errors, index, "url")}
                  {...urlField}
                />
              )}
            />
          </div>
        ))}
      </div>

      {itemsError && <p className={styles.formError}>{itemsError}</p>}
      {errors.root?.message && (
        <p className={styles.formError}>{errors.root.message}</p>
      )}

      <div className={styles.actions}>
        {onBack && (
          <Button type="button" variant="outline" onClick={onBack} disabled={busy}>
            Back
          </Button>
        )}
        <Button type="submit" disabled={busy} className={styles.submitBtn}>
          {busy && <Loader2 size={16} className={styles.spinner} />}
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

export { slotsFromItems };
