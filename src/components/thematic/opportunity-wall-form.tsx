"use client";

import {
  checkboxClass,
  errorClass,
  gridClass,
  inputClass,
  noteClass,
} from "./registration-styles";

import {
  BAZAARS,
  newEntry,
  visibleFields,
  type BazaarEntry,
  type OpportunityWall,
} from "./bazaar-data";
import { Field, FileField, SectionCard } from "./registration-fields";

const bazaarColors: Record<
  string,
  { selected: string; heading: string; dot: string }
> = {
  production: {
    selected:
      "aria-checked:border-amber-500 aria-checked:bg-amber-50 aria-checked:ring-2 aria-checked:ring-amber-500 [&[aria-checked=true]_[data-bazaar-title]]:text-amber-700",
    heading: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  trade: {
    selected:
      "aria-checked:border-teal-500 aria-checked:bg-teal-50 aria-checked:ring-2 aria-checked:ring-teal-500 [&[aria-checked=true]_[data-bazaar-title]]:text-teal-700",
    heading: "bg-teal-50 text-teal-700",
    dot: "bg-teal-500",
  },
  investment: {
    selected:
      "aria-checked:border-indigo-500 aria-checked:bg-indigo-50 aria-checked:ring-2 aria-checked:ring-indigo-500 [&[aria-checked=true]_[data-bazaar-title]]:text-indigo-700",
    heading: "bg-indigo-50 text-indigo-700",
    dot: "bg-indigo-500",
  },
  innovation: {
    selected:
      "aria-checked:border-rose-500 aria-checked:bg-rose-50 aria-checked:ring-2 aria-checked:ring-rose-500 [&[aria-checked=true]_[data-bazaar-title]]:text-rose-700",
    heading: "bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
  },
};

export default function OpportunityWallForm({
  value,
  onChange,
  errors,
  onBusyChange,
}: {
  value: OpportunityWall;
  onChange: (value: OpportunityWall) => void;
  errors: Record<string, string>;
  onBusyChange: (busy: boolean) => void;
}) {
  const update = (key: string, patch: Partial<BazaarEntry>) =>
    onChange({
      ...value,
      entries: { ...value.entries, [key]: { ...value.entries[key], ...patch } },
    });
  const toggle = (key: string) => {
    const selected = value.selected.includes(key)
      ? value.selected.filter((k) => k !== key)
      : BAZAARS.map((b) => b.key).filter(
          (k) => k === key || value.selected.includes(k),
        );
    onChange({
      ...value,
      selected,
      consent: selected.length ? value.consent : false,
      entries: { ...value.entries, [key]: value.entries[key] || newEntry() },
    });
  };
  const error = (id: string) =>
    errors[id] ? (
      <p className={errorClass} id={`${id}-error`} role="alert">
        {errors[id]}
      </p>
    ) : null;
  return (
    <SectionCard
      title="Opportunity Wall · Bazaar Registration"
      optional
      description="Put your opportunity on the Summit’s Opportunity Wall. Choose one or more Bazaars, tell us whether you are offering or looking, and we will help match you with the right people at the Summit."
    >
      <p className="mb-3 text-sm">
        Which Bazaar(s) do you want to join?{" "}
        <span className="text-xs text-gray-500">Select all that apply</span>
      </p>
      <div className="grid grid-cols-1 gap-3 min-[601px]:grid-cols-2">
        {BAZAARS.map((b) => (
          <button
            key={b.key}
            type="button"
            className={`group flex cursor-pointer gap-3 rounded-[14px] border border-gray-200 bg-white p-4 text-left transition-colors hover:border-gray-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none ${bazaarColors[b.key].selected}`}
            role="checkbox"
            aria-checked={value.selected.includes(b.key)}
            onClick={() => toggle(b.key)}
          >
            <span className="text-[26px] leading-none" aria-hidden="true">
              {b.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between gap-2 text-[15px] font-semibold">
                <span data-bazaar-title>{b.name}</span>
                <span
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border border-gray-300 text-xs text-white group-aria-checked:border-indigo-600 group-aria-checked:bg-indigo-600 group-aria-checked:after:content-['✓']"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-0.5 block text-[13px] font-medium text-gray-600">
                {b.tagline}
              </span>
              <span className="mt-1 block text-xs text-gray-500">{b.who}</span>
            </span>
          </button>
        ))}
      </div>
      {BAZAARS.filter((b) => value.selected.includes(b.key)).map((b) => {
        const e = value.entries[b.key];
        return (
          <section
            className="mt-[18px] overflow-hidden rounded-[14px] border border-gray-200"
            key={b.key}
            aria-labelledby={`${b.key}-title`}
          >
            <div
              className={`flex items-center gap-2.5 px-[18px] py-3 ${bazaarColors[b.key].heading}`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${bazaarColors[b.key].dot}`}
                aria-hidden="true"
              />
              <h3 className="text-[15px]" id={`${b.key}-title`}>
                {b.icon} {b.name}
              </h3>
              <button
                type="button"
                className="ml-auto whitespace-nowrap p-1.5 text-[13px] text-gray-500 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
                onClick={() => toggle(b.key)}
              >
                Remove
              </button>
            </div>
            <div className="flex flex-col gap-[18px] px-3 py-[18px] min-[601px]:px-[18px] min-[601px]:py-5">
              <fieldset id={`${b.key}.role`} tabIndex={-1}>
                <legend className="mb-2 text-sm font-medium">
                  I am taking part as <span className="text-red-600">*</span>
                </legend>
                <div
                  className={`grid grid-cols-1 gap-2 min-[601px]:grid-cols-2 ${b.roles.length === 4 ? "min-[721px]:grid-cols-4" : "min-[721px]:grid-cols-3"}`}
                >
                  {b.roles.map((role) => (
                    <label
                      className="flex cursor-pointer flex-col rounded-[10px] border border-gray-200 px-3 py-[11px] has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50 has-[:checked]:ring-1 has-[:checked]:ring-indigo-600"
                      key={role.value}
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <input
                          type="radio"
                          className={checkboxClass}
                          name={`role_${b.key}`}
                          value={role.value}
                          checked={e.role === role.value}
                          aria-invalid={!!errors[`${b.key}.role`]}
                          aria-describedby={
                            errors[`${b.key}.role`]
                              ? `${b.key}.role-error`
                              : undefined
                          }
                          onChange={() => update(b.key, { role: role.value })}
                        />
                        {role.label}
                      </span>
                      <small className="mt-[3px] pl-[26px] text-xs text-gray-500">
                        {role.hint}
                      </small>
                    </label>
                  ))}
                </div>
                {error(`${b.key}.role`)}
              </fieldset>
              <Field
                id={`${b.key}.headline`}
                label="Opportunity headline"
                required
                error={errors[`${b.key}.headline`]}
              >
                <input
                  className={inputClass}
                  id={`${b.key}.headline`}
                  maxLength={100}
                  placeholder={b.headlinePlaceholder}
                  value={e.headline}
                  aria-invalid={!!errors[`${b.key}.headline`]}
                  onChange={(event) =>
                    update(b.key, { headline: event.target.value })
                  }
                />
                <span className="block text-right text-xs text-gray-500">
                  {e.headline.length}/100 · shown in large type on the wall
                </span>
              </Field>
              <Field
                id={`${b.key}.description`}
                label="Describe the opportunity"
                required
                error={errors[`${b.key}.description`]}
              >
                <textarea
                  className={`${inputClass} min-h-[88px] resize-y`}
                  id={`${b.key}.description`}
                  maxLength={500}
                  placeholder={b.descriptionPlaceholder}
                  value={e.description}
                  aria-invalid={!!errors[`${b.key}.description`]}
                  onChange={(event) =>
                    update(b.key, { description: event.target.value })
                  }
                />
                <span className="block text-right text-xs text-gray-500">
                  {e.description.length}/500
                </span>
              </Field>
              {e.role ? (
                <div className={gridClass}>
                  {visibleFields(b, e.role).map((f) => {
                    const id = `${b.key}.${f.name}`;
                    const fieldValue = e.fields[f.name] || "";
                    const setField = (next: string | string[]) =>
                      update(b.key, {
                        fields: { ...e.fields, [f.name]: next },
                      });
                    if (f.type === "multi")
                      return (
                        <fieldset
                          className="col-span-full"
                          key={id}
                          id={id}
                          tabIndex={-1}
                        >
                          <legend className="mb-2 text-sm font-medium">
                            {f.label}
                            {f.required ? (
                              <span className="text-red-600"> *</span>
                            ) : (
                              <span className="text-xs text-gray-500">
                                {" "}
                                Optional
                              </span>
                            )}
                          </legend>
                          <div className="flex flex-wrap gap-2">
                            {f.options?.map((option) => (
                              <button
                                key={option}
                                className="min-h-9 cursor-pointer rounded-[18px] border border-gray-200 bg-white px-[13px] py-[7px] text-left text-[13px] text-gray-600 hover:border-indigo-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-indigo-600 aria-pressed:border-indigo-600 aria-pressed:bg-indigo-600 aria-pressed:text-white disabled:cursor-not-allowed disabled:opacity-60"
                                type="button"
                                aria-pressed={
                                  Array.isArray(fieldValue) &&
                                  fieldValue.includes(option)
                                }
                                onClick={() => {
                                  const current = Array.isArray(fieldValue)
                                    ? fieldValue
                                    : [];
                                  setField(
                                    current.includes(option)
                                      ? current.filter((v) => v !== option)
                                      : [...current, option],
                                  );
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                          {error(id)}
                        </fieldset>
                      );
                    return (
                      <Field
                        key={id}
                        id={id}
                        label={f.label}
                        required={f.required}
                        error={errors[id]}
                      >
                        {f.type === "select" ? (
                          <select
                            id={id}
                            className={inputClass}
                            value={fieldValue as string}
                            aria-invalid={!!errors[id]}
                            onChange={(event) => setField(event.target.value)}
                          >
                            <option value="">Select…</option>
                            {f.options?.map((option) => (
                              <option key={option}>{option}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={id}
                            className={inputClass}
                            value={fieldValue as string}
                            placeholder={f.placeholder}
                            maxLength={500}
                            aria-invalid={!!errors[id]}
                            onChange={(event) => setField(event.target.value)}
                          />
                        )}
                      </Field>
                    );
                  })}
                </div>
              ) : (
                <p className={noteClass}>
                  Choose how you are taking part to see the rest of the
                  questions.
                </p>
              )}
              <FileField
                label="One-page opportunity sheet"
                file={e.file}
                onChange={(file) => update(b.key, { file })}
                onBusyChange={onBusyChange}
              />
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-gray-700">
                <input
                  type="checkbox"
                  className={checkboxClass}
                  checked={e.meeting}
                  onChange={(event) =>
                    update(b.key, { meeting: event.target.checked })
                  }
                />
                <span>
                  Book me a matchmaking meeting in the {b.name}
                  <small className="block text-[13px] text-gray-500">
                    We will suggest matches and a time slot during the Summit.
                  </small>
                </span>
              </label>
              {b.note && <p className={noteClass}>{b.note}</p>}
            </div>
          </section>
        );
      })}
      {!!value.selected.length && (
        <div className="mt-5">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-gray-700">
            <input
              id="consent"
              type="checkbox"
              className={checkboxClass}
              checked={value.consent}
              aria-invalid={!!errors.consent}
              onChange={(event) =>
                onChange({ ...value, consent: event.target.checked })
              }
            />
            <span>
              I agree that my headline, description, organisation name and
              Bazaar category may be shown on the Opportunity Wall (at the venue
              and online), and that CIM may share my contact details with
              participants it matches me with.
            </span>
          </label>
          {error("consent")}
        </div>
      )}
    </SectionCard>
  );
}
