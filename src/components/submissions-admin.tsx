"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import useSWR, { useSWRConfig } from "swr";
import { X } from "lucide-react";
import { BDSRegistration, fetchAdminSubmissionData, fetchSubmissionPage, Submission, SubmissionKind, submissionEndpoints, submissionPageUrl, updateStartupStatus } from "@/api/admin-submissions";
import { RegistrationStatus, StartupRegistrationResponse } from "@/types/startupRegistration";

const registrationStatuses: RegistrationStatus[] = ["Pending", "Contacted", "Confirmed", "Completed", "Cancelled"];

const buttonStyle = "rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed";

const submissionDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kathmandu",
});

function formatSubmissionDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return `${submissionDateFormatter.format(date)}`;
}

function displayValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function StatusDropdown({ id, status, disabled = false }: { id: number; status: RegistrationStatus; disabled?: boolean }) {
  const { mutate } = useSWRConfig();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<RegistrationStatus | null>(null);

  async function changeStatus(value: RegistrationStatus) {
    if (saving || value === status) return;
    setSaving(true);
    setPending(value);
    setError("");
    try {
      const updated = await updateStartupStatus(id, value);
      await mutate(`${submissionEndpoints.startup}${id}/`, updated, { revalidate: false });
      await mutate(
        key => typeof key === "string" && (key === submissionEndpoints.startup || key.startsWith(`${submissionEndpoints.startup}?`)),
      ).catch(() => setError("Saved, but the list could not refresh. Please reload."));
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Unable to update status.");
    } finally {
      setPending(null);
      setSaving(false);
    }
  }

  return (
    <div>
      <select
        aria-label={`Status for submission ${id}`}
        className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm disabled:cursor-wait disabled:opacity-50"
        value={pending ?? status}
        disabled={disabled || saving}
        onChange={event => void changeStatus(event.target.value as RegistrationStatus)}
      >
        {registrationStatuses.map(value => <option key={value} value={value}>{value}</option>)}
      </select>
      {saving && <p role="status" className="mt-1 text-xs text-gray-500">Saving…</p>}
      {error && <p role="alert" className="mt-1 max-w-xs text-xs text-red-700">{error}</p>}
    </div>
  );
}

function SubmissionDetails({ item, kind, close }: { item: Submission; kind: SubmissionKind; close: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  const { data, error, isLoading, mutate } = useSWR<BDSRegistration | StartupRegistrationResponse>(
    `${submissionEndpoints[kind]}${item.id}/`,
    fetchAdminSubmissionData,
    { shouldRetryOnError: false },
  );
  return (
    <dialog
      ref={dialogRef}
      className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-xl border bg-white p-6 shadow-2xl backdrop:bg-black/50"
      aria-labelledby="submission-details-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
      }}
    >
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 id="submission-details-title" className="text-xl font-semibold">Submission details</h2>
        <button type="button" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" onClick={close} aria-label="Close details"><X className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      {isLoading && <p role="status">Loading full submission…</p>}
      {error && <div role="alert" className="mb-4 text-red-700">{error.message} <button className={buttonStyle} onClick={() => void mutate()}>Retry details</button></div>}
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(data ?? item).filter(([field]) => field !== "id").map(([field, value]) => (
          <div key={field} className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{field.replaceAll("_", " ")}</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-900">{field === "status" && kind === "startup" ? <StatusDropdown id={item.id} status={value as RegistrationStatus} disabled={isLoading || !!error} /> : field === "created_at" || field === "updated_at" ? formatSubmissionDate(value) : displayValue(value)}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}

export default function SubmissionsAdmin({ kind }: { kind: SubmissionKind }) {
  const [url, setUrl] = useState(submissionEndpoints[kind]);
  const [status, setStatus] = useState<RegistrationStatus | "">("");
  const [selected, setSelected] = useState<Submission | null>(null);
  const { data, error, isLoading, isValidating } = useSWR(url, fetchSubmissionPage, { shouldRetryOnError: false });
  const title = kind === "bds" ? "BDS Connect Registrations" : "Startup & Entrepreneurship Enquiries";
  const rows = data?.results ?? [];

  function navigate(link: string) {
    const pageUrl = new URL(submissionPageUrl(kind, link));
    if (kind === "startup" && status) pageUrl.searchParams.set("status", status);
    setUrl(pageUrl.toString());
    setSelected(null);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <Link href="/admin" className="text-sm text-gray-600 hover:underline">← Back to Admin Dashboard</Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-gray-900">{title}</h1><p className="mt-1 text-sm text-gray-500">View submitted forms and contact details.</p></div>
          <Link className={buttonStyle} href={kind === "bds" ? "/admin/startup-and-entrepreneurship" : "/admin/bds-connect"}>{kind === "bds" ? "Startup Enquiries" : "BDS Connect"}</Link>
        </div>
        <section className="overflow-hidden rounded-xl border bg-white shadow-sm" aria-label="Submissions">
          {kind === "startup" && (
            <div className="border-b p-4">
              <label className="flex w-full flex-col gap-1.5 text-sm font-medium text-gray-700 sm:w-56">
                Status
                <select
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2"
                  value={status}
                  onChange={(event) => {
                    const value = event.target.value as RegistrationStatus | "";
                    setStatus(value);
                    const params = new URLSearchParams();
                    if (value) params.set("status", value);
                    setUrl(submissionEndpoints.startup + (value ? `?${params.toString()}` : ""));
                    setSelected(null);
                  }}
                >
                  <option value="">All statuses</option>
                  {registrationStatuses.map(value => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
            </div>
          )}
          {error ? <div className="p-6 text-red-700" role="alert">{error.message}</div> : isLoading ? <p className="p-6 text-gray-500" role="status">Loading submissions…</p> : <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{title}</caption>
                <thead className="bg-gray-50 text-gray-600"><tr>{["ID", "Name", ...(kind === "startup" ? ["Status"] : []), "Track", "Organisation", "Phone", "Email", "Submitted", "Details"].map(label => <th scope="col" className="whitespace-nowrap px-4 py-3" key={label}>{label}</th>)}</tr></thead>
                <tbody className="divide-y">{rows.map(item => <tr key={item.id} className="align-top">
                  <td className="px-4 py-3">{item.id}</td>
                  <td className="px-4 py-3 font-medium">{"name" in item ? item.name : item.full_name}</td>
                  {kind === "startup" && <td className="px-4 py-3">{"status" in item && <StatusDropdown id={item.id} status={item.status} />}</td>}
                  <td className="px-4 py-3">{item.track === "business" ? "Business" : item.track === "provider" ? "Service Provider" : item.track}</td>
                  <td className="px-4 py-3">{displayValue("full_name" in item ? item.organization_name : item.business_name)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{item.phone}</td>
                  <td className="px-4 py-3">{displayValue(item.email)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatSubmissionDate(item.created_at)}</td>
                  <td className="px-4 py-3"><button className={buttonStyle} onClick={() => setSelected(item)} aria-label={`View submission ${item.id}`}>View</button></td>
                </tr>)}</tbody>
              </table>
              {rows.length === 0 && <p className="p-8 text-center text-gray-500">No submissions found.</p>}
            </div>
            <div className="flex items-center justify-end gap-4 border-t p-4">
              <div className="flex gap-2">
                <button className={buttonStyle} disabled={!data?.previous || isValidating} onClick={() => data?.previous && navigate(data.previous)}>Previous</button>
                <button className={buttonStyle} disabled={!data?.next || isValidating} onClick={() => data?.next && navigate(data.next)}>Next</button>
              </div>
            </div>
          </>}
        </section>
        {selected && <SubmissionDetails key={selected.id} item={selected} kind={kind} close={() => setSelected(null)} />}
      </div>
    </main>
  );
}
