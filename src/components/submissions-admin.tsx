"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { fetchAdminSubmissionData, fetchSubmissionPage, Submission, SubmissionKind, submissionEndpoints, submissionPageUrl } from "@/api/admin-submissions";
import { StartupRegistrationResponse } from "@/types/startupRegistration";

const buttonStyle = "rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed";

function displayValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function SubmissionDetails({ item, kind, close }: { item: Submission; kind: SubmissionKind; close: () => void }) {
  const { data, error, isLoading, mutate } = useSWR<StartupRegistrationResponse>(
    kind === "startup" ? `${submissionEndpoints.startup}${item.id}/` : null,
    fetchAdminSubmissionData,
    { shouldRetryOnError: false },
  );
  return (
    <section className="rounded-xl border bg-white p-6" aria-labelledby="submission-details-title">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 id="submission-details-title" className="text-xl font-semibold">Submission #{item.id}</h2>
        <button className={buttonStyle} onClick={close}>Close details</button>
      </div>
      {isLoading && <p role="status">Loading full enquiry…</p>}
      {error && <div role="alert" className="mb-4 text-red-700">{error.message} <button className={buttonStyle} onClick={() => void mutate()}>Retry details</button></div>}
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(data ?? item).map(([field, value]) => (
          <div key={field} className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{field.replaceAll("_", " ")}</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-900">{displayValue(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function SubmissionsAdmin({ kind }: { kind: SubmissionKind }) {
  const [url, setUrl] = useState(submissionEndpoints[kind]);
  const [track, setTrack] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Submission | null>(null);
  const { data, error, isLoading, isValidating, mutate } = useSWR(url, fetchSubmissionPage, { shouldRetryOnError: false });
  const title = kind === "bds" ? "BDS Connect Registrations" : "Startup & Entrepreneurship Enquiries";
  const rows = (data?.results ?? []).filter(item => Object.values(item).some(value => String(value ?? "").toLowerCase().includes(search.trim().toLowerCase())));

  function navigate(link: string) {
    setUrl(submissionPageUrl(kind, link));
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
          <div className="flex flex-wrap items-end gap-4 border-b p-4">
            <label className="flex flex-col gap-1 text-sm">Search this page
              <input className="rounded-lg border px-3 py-2" value={search} onChange={event => setSearch(event.target.value)} placeholder="Name, phone, organisation…" type="search" />
            </label>
            {kind === "bds" && <label className="flex flex-col gap-1 text-sm">Track
              <select className="rounded-lg border px-3 py-2" value={track} onChange={event => {
                const value = event.target.value;
                setTrack(value);
                setUrl(submissionEndpoints.bds + (value ? `?track=${value}` : ""));
                setSelected(null);
              }}><option value="">All tracks</option><option value="business">Business</option><option value="provider">Service Provider</option></select>
            </label>}
            <button className={buttonStyle} disabled={isValidating} onClick={() => void mutate()}>{isValidating ? "Refreshing…" : "Refresh"}</button>
            {data && !error && <p className="py-2 text-sm text-gray-500">{data.count} total submissions</p>}
          </div>
          {error ? <div className="p-6 text-red-700" role="alert">{error.message}</div> : isLoading ? <p className="p-6 text-gray-500" role="status">Loading submissions…</p> : <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{title}</caption>
                <thead className="bg-gray-50 text-gray-600"><tr>{["ID", "Name", "Track", "Organisation", "Phone", "Email", "Submitted", "Details"].map(label => <th scope="col" className="whitespace-nowrap px-4 py-3" key={label}>{label}</th>)}</tr></thead>
                <tbody className="divide-y">{rows.map(item => <tr key={item.id} className="align-top">
                  <td className="px-4 py-3">{item.id}</td>
                  <td className="px-4 py-3 font-medium">{"name" in item ? item.name : item.full_name}{"status" in item && <span className="mt-1 block text-xs text-gray-500">{item.status}</span>}</td>
                  <td className="px-4 py-3">{item.track === "business" ? "Business" : item.track === "provider" ? "Service Provider" : item.track}</td>
                  <td className="px-4 py-3">{displayValue("full_name" in item ? item.organization_name : item.business_name)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{item.phone}</td>
                  <td className="px-4 py-3">{displayValue(item.email)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{item.created_at ? new Date(item.created_at).toLocaleString() : "—"}</td>
                  <td className="px-4 py-3"><button className={buttonStyle} onClick={() => setSelected(item)} aria-label={`View submission ${item.id}`}>View</button></td>
                </tr>)}</tbody>
              </table>
              {rows.length === 0 && <p className="p-8 text-center text-gray-500">{search ? "No matching submissions on this page." : "No submissions found."}</p>}
            </div>
            <div className="flex items-center justify-between gap-4 border-t p-4">
              <p className="text-sm text-gray-500">Showing {rows.length} of {data?.results.length ?? 0} submissions on this page</p>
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
