"use client";

import { buttonClass, errorClass } from "./registration-styles";

import { useId, useRef, useState, type ReactNode } from "react";

export function SectionCard({
  title,
  description,
  optional,
  children,
}: {
  title: string;
  description?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="mb-[22px] rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-4 py-3.5 min-[601px]:px-6 min-[601px]:py-4">
        <div className="flex items-center justify-between gap-2.5">
          <h2 className="text-base font-semibold text-gray-800">{title}</h2>
          {optional && <span className="text-xs text-gray-500">Optional</span>}
        </div>
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
      <div className="px-4 py-[18px] min-[601px]:px-6 min-[601px]:py-[22px]">
        {children}
      </div>
    </section>
  );
}

export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
  full,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? "col-span-full" : ""}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 min-[601px]:flex-nowrap">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-600"> *</span>}
        </label>
        {!required && <span className="text-xs text-gray-500">Optional</span>}
      </div>
      {hint && (
        <p className="-mt-0.5 text-xs text-gray-500" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className={errorClass} id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function FileField({
  label,
  file,
  onChange,
  presentation = false,
  maxMB = 5,
  onBusyChange,
}: {
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  presentation?: boolean;
  maxMB?: number;
  onBusyChange?: (busy: boolean) => void;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 min-[601px]:flex-nowrap">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
        </label>
        <span className="text-xs text-gray-500">Optional</span>
      </div>
      <div className="flex items-center gap-3 rounded-[10px] border border-gray-200 bg-white p-[7px]">
        <input
          ref={input}
          id={id}
          type="file"
          className="sr-only"
          accept={presentation ? ".pptx,.ppt,.pdf" : ".pdf,application/pdf"}
          disabled={busy}
          aria-describedby={`${id}-help${error ? ` ${id}-error` : ""}`}
          onChange={async (event) => {
            const selected = event.target.files?.[0];
            event.target.value = "";
            if (!selected) return;
            const extension = selected.name.split(".").pop()?.toLowerCase();
            if (
              !(presentation ? ["pptx", "ppt", "pdf"] : ["pdf"]).includes(
                extension || "",
              )
            ) {
              setError(
                `Choose a ${presentation ? "PPTX, PPT or PDF" : "PDF"} file.`,
              );
              return;
            }
            if (!selected.size || selected.size > maxMB * 1024 * 1024) {
              setError(`Choose a non-empty file up to ${maxMB} MB.`);
              return;
            }
            setBusy(true);
            onBusyChange?.(true);
            setError("");
            try {
              if (extension === "pdf") {
                const { PDFDocument } = await import("pdf-lib");
                const pdf = await PDFDocument.load(
                  await selected.arrayBuffer(),
                );
                if (!pdf.getPageCount()) throw new Error("Empty PDF");
              }
              onChange(selected);
            } catch {
              setError(
                "This PDF could not be read. Choose a valid, unencrypted PDF.",
              );
            } finally {
              setBusy(false);
              onBusyChange?.(false);
            }
          }}
        />
        <button
          type="button"
          className={buttonClass}
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          {busy ? "Checking…" : file ? "Change" : "Upload"}
        </button>
        <span
          className="min-w-0 truncate text-[13px] text-gray-500"
          id={`${id}-help`}
        >
          {file
            ? file.name
            : `No file chosen (${presentation ? "PPTX, PPT, PDF" : "PDF only"} · up to ${maxMB} MB)`}
        </span>
        {file && (
          <button
            type="button"
            className="ml-auto shrink-0 cursor-pointer whitespace-nowrap border-0 bg-transparent p-1.5 text-xs text-gray-500 hover:text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={busy}
            aria-label={`Remove ${label}`}
            onClick={() => {
              onChange(null);
              setError("");
            }}
          >
            Remove
          </button>
        )}
      </div>
      {error && (
        <p className={errorClass} id={`${id}-error`} role="alert">
          {error}{" "}
          {file
            ? "Your previously selected file is still attached."
            : "No new file was attached."}
        </p>
      )}
    </div>
  );
}
