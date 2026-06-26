"use client";

import { cn } from "@/lib/utils/cn";
import { format, isValid, parseISO, startOfDay } from "date-fns";
import { CalendarDays } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import styles from "./date-picker.module.scss";

interface DatePickerProps {
  label?: string;
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  minDate?: Date;
  id?: string;
}

function parseValue(value?: string) {
  if (!value) return undefined;
  const parsed = parseISO(value);
  return isValid(parsed) ? parsed : undefined;
}

export function DatePicker({
  label,
  value,
  onChange,
  error,
  placeholder = "Select deadline",
  minDate,
  id: idProp,
}: DatePickerProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selected = parseValue(value);
  const min = minDate ?? startOfDay(new Date());

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleSelect = (date?: Date) => {
    if (!date) return;
    onChange(format(date, "yyyy-MM-dd"));
    setOpen(false);
  };

  return (
    <div className={styles.wrapper}>
      {label ? (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      ) : null}
      <div ref={containerRef} className={styles.control}>
        <button
          id={id}
          type="button"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen((prev) => !prev)}
          className={cn(styles.trigger, error && styles.triggerError)}
        >
          <CalendarDays size={18} className={styles.icon} aria-hidden />
          <span className={cn(!selected && styles.triggerPlaceholder)}>
            {selected ? format(selected, "PPP") : placeholder}
          </span>
        </button>
        {open ? (
          <div className={styles.popover} role="dialog" aria-label={label ?? "Choose date"}>
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={handleSelect}
              disabled={{ before: min }}
              defaultMonth={selected ?? min}
              className={styles.calendar}
            />
          </div>
        ) : null}
      </div>
      {error ? <p className={styles.error}>{error}</p> : null}
    </div>
  );
}
