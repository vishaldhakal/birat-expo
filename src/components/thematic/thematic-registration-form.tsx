"use client";

import {
  bannerClass,
  buttonClass,
  checkboxClass,
  errorClass,
  gridClass,
  inputClass,
  mainClass,
  noteClass,
} from "./registration-styles";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { fetchThematicSessions, type ThematicSession } from "@/types/thematic";
import { registerForThematic, ThematicRegistrationError } from "@/api/thematic";
import { useRouter, useSearchParams } from "next/navigation";
import { emptyWall, validateWall, type OpportunityWall } from "./bazaar-data";
import OpportunityWallForm from "./opportunity-wall-form";
import { Field, FileField, SectionCard } from "./registration-fields";
import {
  buildRegistrationPayload,
  type RegistrationValues,
} from "./registration-payload";

const schema: yup.ObjectSchema<RegistrationValues> = yup.object({
  name: yup.string().trim().max(255).required("Name is required"),
  organization: yup
    .string()
    .trim()
    .max(255)
    .required("Organization is required"),
  designation: yup.string().trim().max(255).optional(),
  address: yup.string().trim().max(255).required("Address is required"),
  email: yup
    .string()
    .trim()
    .max(254)
    .email("Enter a valid email address")
    .required("Email is required"),
  contact: yup
    .string()
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .matches(/^\+?\d{9,15}$/, "Enter a valid phone number")
    .max(15, "Use no more than 15 characters, including +")
    .required("Contact number is required"),
  sessions: yup
    .array()
    .of(yup.number().integer().positive().required())
    .min(1, "Please select at least one session")
    .required(),
  opportunity_theme1: yup.string().trim().max(255).optional(),
  opportunity_theme2: yup.string().trim().max(255).optional(),
  opportunity_theme3: yup.string().trim().max(255).optional(),
  business_connections: yup.string().max(255).optional(),
  additional_info: yup.string().optional(),
});

const connections = [
  "Buyers / Bulk Purchasers",
  "Suppliers / Raw Materials",
  "Distributors / Dealers",
  "Investors / Joint-Venture Partners",
  "Technology / Technical Partners",
  "Export Markets / International Buyers",
  "Other Business Collaborations",
];
const personalFields = [
  {
    name: "name",
    label: "Full Name",
    placeholder: "e.g. Ram Prasad Sharma",
    autoComplete: "name",
  },
  {
    name: "organization",
    label: "Organization",
    placeholder: "Company / Chamber",
    autoComplete: "organization",
  },
  {
    name: "designation",
    label: "Designation",
    placeholder: "e.g. CEO, Director",
    autoComplete: "organization-title",
  },
  {
    name: "address",
    label: "Address",
    placeholder: "City, District",
    autoComplete: "street-address",
  },
  {
    name: "email",
    label: "Email Address",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    name: "contact",
    label: "Contact Number",
    placeholder: "+977-98XXXXXXXX",
    autoComplete: "tel",
  },
] as const;

export default function ThematicRegistrationForm() {
  const [loading, setLoading] = useState(false);
  const submitting = useRef(false);
  const [fileChecks, setFileChecks] = useState(0);
  const [sessions, setSessions] = useState<ThematicSession[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [sessionsError, setSessionsError] = useState("");
  const [reload, setReload] = useState(0);
  const [presentation, setPresentation] = useState<File | null>(null);
  const [generalSheet, setGeneralSheet] = useState<File | null>(null);
  const [wall, setWall] = useState<OpportunityWall>(emptyWall);
  const [wallErrors, setWallErrors] = useState<Record<string, string>>({});
  const [wallAttempted, setWallAttempted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const preSelectedSession = searchParams.get("session");
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
    watch,
    getValues,
  } = useForm<RegistrationValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      organization: "",
      designation: "",
      address: "",
      email: "",
      contact: "",
      sessions: [],
      opportunity_theme1: "",
      opportunity_theme2: "",
      opportunity_theme3: "",
      business_connections: "",
      additional_info: "",
    },
  });
  const selectedSessions = watch("sessions");
  const onBusyChange = useCallback(
    (busy: boolean) =>
      setFileChecks((count) => Math.max(0, count + (busy ? 1 : -1))),
    [],
  );

  useEffect(() => {
    let active = true;
    setSessionsLoading(true);
    setSessionsError("");
    fetchThematicSessions()
      .then((items) => {
        if (!active) return;
        setSessions(items);
        const current = getValues("sessions").filter((id) =>
          items.some((session) => session.id === id),
        );
        const id = Number(preSelectedSession);
        if (items.some((session) => session.id === id) && !current.includes(id))
          current.push(id);
        setValue("sessions", current);
      })
      .catch(() => {
        if (active)
          setSessionsError("We couldn’t load the sessions. Please try again.");
      })
      .finally(() => {
        if (active) setSessionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reload, preSelectedSession, getValues, setValue]);

  const checkWall = () => {
    const next = validateWall(wall);
    setWallErrors(next);
    setWallAttempted(true);
    return next;
  };
  const submit = async (data: RegistrationValues) => {
    const next = checkWall();
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    if (submitting.current || fileChecks) return;
    if (
      !data.sessions.every((id) =>
        sessions.some((session) => session.id === id),
      )
    ) {
      setSubmitError("Please select an available session.");
      return;
    }
    submitting.current = true;
    setLoading(true);
    setSubmitError("");
    try {
      const form = await buildRegistrationPayload(
        data,
        wall,
        presentation,
        generalSheet,
      );
      const result = await registerForThematic(form);
      const summary = new URLSearchParams();
      if (result.id != null) summary.set("id", String(result.id));
      if (result.bazaar_name) summary.set("bazaar", result.bazaar_name);
      if (Array.isArray(result.sessions)) {
        summary.set("sessions", result.sessions.map((session: ThematicSession) => session.title).join(", "));
      }
      router.push(`/thematic/thank-you?${summary}`);
    } catch (error) {
      if (error instanceof ThematicRegistrationError) {
        const bazaarErrors: Record<string, string> = {};
        for (const [field, message] of Object.entries(error.fields)) {
          const name = field === "session_ids" ? "sessions" : field;
          if (Object.prototype.hasOwnProperty.call(getValues(), name)) {
            setError(name as keyof RegistrationValues, { type: "server", message });
          } else if (field === "consent_publish") {
            bazaarErrors.consent = message;
          } else if (wall.selected[0]) {
            for (const key of wall.selected) {
              bazaarErrors[`${key}.${field}`] = message;
            }
          }
        }
        setWallErrors(bazaarErrors);
      }
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again.",
      );
      submitting.current = false;
      setLoading(false);
    }
  };

  return (
    <main className={mainClass}>
      <form
        noValidate
        onSubmit={handleSubmit(submit, () => {
          checkWall();
        })}
        aria-busy={loading}
      >
        <fieldset
          className="m-0 min-w-0 border-0 p-0"
          disabled={loading || fileChecks > 0}
        >
          <SectionCard title="Personal Information">
            <div className={gridClass}>
              {personalFields.map((field) => (
                <Field
                  key={field.name}
                  id={field.name}
                  label={field.label}
                  required={field.name !== "designation"}
                  error={errors[field.name]?.message}
                >
                  <input
                    id={field.name}
                    type={
                      field.name === "email"
                        ? "email"
                        : field.name === "contact"
                          ? "tel"
                          : "text"
                    }
                    {...register(field.name)}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    className={inputClass}
                    aria-invalid={!!errors[field.name]}
                    aria-describedby={
                      errors[field.name] ? `${field.name}-error` : undefined
                    }
                  />
                </Field>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="Opportunity & Networking Interests">
            <div className={gridClass}>
              {(
                [
                  "opportunity_theme1",
                  "opportunity_theme2",
                  "opportunity_theme3",
                ] as const
              ).map((name, index) => (
                <Field
                  key={name}
                  id={name}
                  label={`Opportunity Theme ${index + 1}`}
                  full={index === 0}
                  hint={
                    index === 0
                      ? "Primary area of business interest you are bringing to the summit"
                      : undefined
                  }
                  error={errors[name]?.message}
                >
                  <input
                    id={name}
                    {...register(name)}
                    className={inputClass}
                    placeholder={
                      [
                        "e.g. Agricultural export",
                        "e.g. Technology partnerships",
                        "e.g. Investment in tourism",
                      ][index]
                    }
                    maxLength={255}
                  />
                </Field>
              ))}
              <Field
                id="business_connections"
                label="What types of business connections are you seeking?"
                full
                hint="Select the type of business connection you are looking for"
              >
                <select
                  id="business_connections"
                  {...register("business_connections")}
                  className={inputClass}
                >
                  <option value="">Select connection type…</option>
                  {connections.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </Field>
            </div>
          </SectionCard>
          <SectionCard
            title="Select Sessions *"
            description="Choose every day you plan to attend."
          >
            {sessionsLoading ? (
              <p role="status" className={noteClass}>
                Loading sessions…
              </p>
            ) : sessionsError ? (
              <div role="alert">
                <p className={errorClass}>{sessionsError}</p>
                <button
                  type="button"
                  className={buttonClass}
                  onClick={() => setReload((value) => value + 1)}
                >
                  Retry
                </button>
              </div>
            ) : !sessions.length ? (
              <p className={noteClass}>
                No sessions are available for registration yet. Please check
                back soon.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {sessions.map((session) => (
                  <label
                    key={session.id}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 px-4 py-3.5 has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50"
                  >
                    <input
                      type="checkbox"
                      className={checkboxClass}
                      checked={selectedSessions.includes(session.id)}
                      aria-invalid={!!errors.sessions}
                      aria-describedby={
                        errors.sessions ? "sessions-error" : undefined
                      }
                      onChange={(event) =>
                        setValue(
                          "sessions",
                          event.target.checked
                            ? [...selectedSessions, session.id]
                            : selectedSessions.filter(
                                (id) => id !== session.id,
                              ),
                          { shouldValidate: true, shouldDirty: true },
                        )
                      }
                    />
                    <span>
                      <b className="block text-sm font-semibold">
                        {session.title}
                      </b>
                      <small className="font-medium text-indigo-600">
                        {session.date}{" "}
                        <span className="font-normal text-gray-500">
                          · {session.start_time?.slice(0, 5)}
                          {session.end_time
                            ? ` – ${session.end_time.slice(0, 5)}`
                            : ""}
                        </span>
                      </small>
                    </span>
                  </label>
                ))}
              </div>
            )}
            {errors.sessions && (
              <p className={errorClass} id="sessions-error" role="alert">
                {errors.sessions.message}
              </p>
            )}
          </SectionCard>
          <SectionCard title="Presentation" optional>
            <FileField
              label="Presentation Slide"
              presentation
              maxMB={10}
              file={presentation}
              onChange={setPresentation}
              onBusyChange={onBusyChange}
            />
          </SectionCard>
          <OpportunityWallForm
            value={wall}
            onChange={(next) => {
              setWall(next);
              if (wallAttempted) setWallErrors(validateWall(next));
            }}
            errors={wallErrors}
            onBusyChange={onBusyChange}
          />
          <SectionCard title="Additional Information">
            <div className="grid gap-5">
              <Field
                id="additional_info"
                label="Any other notes or special requirements"
              >
                <textarea
                  id="additional_info"
                  {...register("additional_info")}
                  className={`${inputClass} min-h-[88px] resize-y`}
                  placeholder="Write here…"
                  rows={3}
                />
              </Field>
              <FileField
                label="General Opportunity Wall PDF"
                file={generalSheet}
                maxMB={5}
                onChange={setGeneralSheet}
                onBusyChange={onBusyChange}
              />
            </div>
          </SectionCard>
        </fieldset>
        {!!Object.keys(wallErrors).length && (
          <p className={bannerClass} role="alert">
            Please complete the highlighted Bazaar fields and publication
            consent.
          </p>
        )}
        {submitError && (
          <p className={bannerClass} role="alert">
            {submitError}
          </p>
        )}
        <button
          type="submit"
          className={`${buttonClass} min-h-[50px] w-full !rounded-[10px] !p-3.5 !text-[15px]`}
          disabled={
            loading ||
            fileChecks > 0 ||
            sessionsLoading ||
            !!sessionsError ||
            !sessions.length
          }
        >
          {loading
            ? "Submitting Registration…"
            : fileChecks
              ? "Checking file…"
              : "Complete Registration"}
        </button>
      </form>
    </main>
  );
}
