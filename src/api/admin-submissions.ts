import axios from "axios";
import { BDSConnectPayload, BDS_API_BASE_URL } from "./bdsConnect";
import { RegistrationStatus, StartupRegistrationResponse } from "@/types/startupRegistration";

export type BDSRegistration = BDSConnectPayload & { id: number; created_at: string };
export type StartupSummary = Pick<StartupRegistrationResponse,
  "id" | "track" | "status" | "full_name" | "phone" | "email" |
  "organization_name" | "role" | "municipality" | "heard_about_us" |
  "consent" | "keep_updated" | "created_at"
>;
export type Submission = BDSRegistration | StartupSummary;
export type SubmissionKind = "bds" | "startup";
export interface SubmissionPage {
  count: number;
  next: string | null;
  previous: string | null;
  results: Submission[];
}

export const submissionEndpoints = {
  bds: `${BDS_API_BASE_URL}/api/bds/connect/`,
  startup: `${BDS_API_BASE_URL}/api/startup/registrations/`,
};

export async function updateStartupStatus(id: number, status: RegistrationStatus) {
  const token = localStorage.getItem("adminToken") || localStorage.getItem("jwtToken");
  try {
    const { data } = await axios.patch<StartupRegistrationResponse>(
      `${submissionEndpoints.startup}${id}/`,
      { status },
      { headers: { Accept: "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) } },
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if ([401, 403].includes(error.response?.status ?? 0)) {
        throw new Error("Access denied. An authenticated admin/staff session is required to update status.");
      }
      const message = error.response?.data?.status ?? error.response?.data?.detail;
      if (message) throw new Error(Array.isArray(message) ? message.join(", ") : String(message));
    }
    throw new Error("Unable to update status. Please try again.");
  }
}

export async function fetchAdminSubmissionData<T>(url: string): Promise<T> {
  const token = localStorage.getItem("adminToken") || localStorage.getItem("jwtToken");
  try {
    const { data } = await axios.get<T>(url, {
      headers: { Accept: "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) {
      throw new Error("Access denied. The API requires an authenticated admin/staff session to read these submissions.");
    }
    throw new Error("Unable to load submissions. Please try again.");
  }
}

export async function fetchSubmissionPage(url: string): Promise<SubmissionPage> {
  const data = await fetchAdminSubmissionData<SubmissionPage | Submission[]>(url);
  if (Array.isArray(data)) return { count: data.length, results: data, next: null, previous: null };
  if (!data || !Array.isArray(data.results)) throw new Error("The API returned an unexpected submission list.");
  return data;
}

// Keep pagination requests on the configured endpoint, including when the API
// generates HTTP links behind its HTTPS reverse proxy.
export function submissionPageUrl(kind: SubmissionKind, link?: string | null) {
  const endpoint = submissionEndpoints[kind];
  return link ? endpoint + new URL(link, endpoint).search : endpoint;
}
