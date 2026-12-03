"use client";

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
    <section className="card">
      <div className="hd">
        <div className="row">
          <h2>{title}</h2>
          {optional && <span className="opt">Optional</span>}
        </div>
        {description && <p>{description}</p>}
      </div>
      <div className="bd">{children}</div>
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
    <div className={`f${full ? " full" : ""}`}>
      <div className="lab">
        <label htmlFor={id}>
          {label}
          {required && <span className="req"> *</span>}
        </label>
        {!required && <span className="opt">Optional</span>}
      </div>
      {hint && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="err" id={`${id}-error`} role="alert">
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
    <div className="f">
      <div className="lab">
        <label htmlFor={id}>{label}</label>
        <span className="opt">Optional</span>
      </div>
      <div className="up">
        <input
          ref={input}
          id={id}
          type="file"
          className="file-input"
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
          className="btn"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          {busy ? "Checking…" : file ? "Change" : "Upload"}
        </button>
        <span className="nm" id={`${id}-help`}>
          {file
            ? file.name
            : `No file chosen (${presentation ? "PPTX, PPT, PDF" : "PDF only"} · up to ${maxMB} MB)`}
        </span>
        {file && (
          <button
            type="button"
            className="clr"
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
        <p className="err" id={`${id}-error`} role="alert">
          {error}{" "}
          {file
            ? "Your previously selected file is still attached."
            : "No new file was attached."}
        </p>
      )}
    </div>
  );
}
