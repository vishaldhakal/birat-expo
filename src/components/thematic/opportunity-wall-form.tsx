"use client";

import {
  BAZAARS,
  newEntry,
  visibleFields,
  type BazaarEntry,
  type OpportunityWall,
} from "./bazaar-data";
import { Field, FileField, SectionCard } from "./registration-fields";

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
      <p className="err" id={`${id}-error`} role="alert">
        {errors[id]}
      </p>
    ) : null;
  return (
    <SectionCard
      title="Opportunity Wall · Bazaar Registration"
      optional
      description="Put your opportunity on the Summit’s Opportunity Wall. Choose one or more Bazaars, tell us whether you are offering or looking, and we will help match you with the right people at the Summit."
    >
      <p className="picker-label">
        Which Bazaar(s) do you want to join?{" "}
        <span className="opt">Select all that apply</span>
      </p>
      <div className="bzs">
        {BAZAARS.map((b) => (
          <button
            key={b.key}
            type="button"
            className={`bz ${b.key}`}
            role="checkbox"
            aria-checked={value.selected.includes(b.key)}
            onClick={() => toggle(b.key)}
          >
            <span className="ic" aria-hidden="true">
              {b.icon}
            </span>
            <span className="bz-copy">
              <span className="t">
                <span>{b.name}</span>
                <span className="box" aria-hidden="true" />
              </span>
              <span className="tg">{b.tagline}</span>
              <span className="wh">{b.who}</span>
            </span>
          </button>
        ))}
      </div>
      {BAZAARS.filter((b) => value.selected.includes(b.key)).map((b) => {
        const e = value.entries[b.key];
        return (
          <section
            className={`sub ${b.key}`}
            key={b.key}
            aria-labelledby={`${b.key}-title`}
          >
            <div className="sh">
              <span className="dot" />
              <h3 id={`${b.key}-title`}>
                {b.icon} {b.name}
              </h3>
              <button type="button" onClick={() => toggle(b.key)}>
                Remove
              </button>
            </div>
            <div className="sb">
              <fieldset id={`${b.key}.role`} tabIndex={-1}>
                <legend>
                  I am taking part as <span className="req">*</span>
                </legend>
                <div className={`roles${b.roles.length === 4 ? " r4" : ""}`}>
                  {b.roles.map((role) => (
                    <label className="role" key={role.value}>
                      <span>
                        <input
                          type="radio"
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
                      <small>{role.hint}</small>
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
                  className="inp"
                  id={`${b.key}.headline`}
                  maxLength={100}
                  placeholder={b.headlinePlaceholder}
                  value={e.headline}
                  aria-invalid={!!errors[`${b.key}.headline`]}
                  onChange={(event) =>
                    update(b.key, { headline: event.target.value })
                  }
                />
                <span className="count">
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
                  className="inp"
                  id={`${b.key}.description`}
                  maxLength={500}
                  placeholder={b.descriptionPlaceholder}
                  value={e.description}
                  aria-invalid={!!errors[`${b.key}.description`]}
                  onChange={(event) =>
                    update(b.key, { description: event.target.value })
                  }
                />
                <span className="count">{e.description.length}/500</span>
              </Field>
              {e.role ? (
                <div className="grid">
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
                          className="full"
                          key={id}
                          id={id}
                          tabIndex={-1}
                        >
                          <legend>
                            {f.label}
                            {f.required ? (
                              <span className="req"> *</span>
                            ) : (
                              <span className="opt"> Optional</span>
                            )}
                          </legend>
                          <div className="chips">
                            {f.options?.map((option) => (
                              <button
                                key={option}
                                className="chip"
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
                            className="inp"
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
                            className="inp"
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
                <p className="note">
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
              <label className="chk">
                <input
                  type="checkbox"
                  checked={e.meeting}
                  onChange={(event) =>
                    update(b.key, { meeting: event.target.checked })
                  }
                />
                <span>
                  Book me a matchmaking meeting in the {b.name}
                  <small>
                    We will suggest matches and a time slot during the Summit.
                  </small>
                </span>
              </label>
              {b.note && <p className="note">{b.note}</p>}
            </div>
          </section>
        );
      })}
      {!!value.selected.length && (
        <div className="consent">
          <label className="chk">
            <input
              id="consent"
              type="checkbox"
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
