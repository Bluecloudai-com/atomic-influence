"use client";

import { useActionState, useState } from "react";
import { joinWaitlist, type Role, type WaitlistState } from "./actions";
import { DESCRIPTION_MAX } from "./constants";

const initialState: WaitlistState = { status: "idle" };

const ROLE_OPTIONS: { value: Role; title: string; blurb: string }[] = [
  {
    value: "creator",
    title: "I'm a creator",
    blurb: "Get seen for what you really deliver.",
  },
  {
    value: "brand",
    title: "I'm a brand",
    blurb: "Pick creators on verified reach.",
  },
];

const DESCRIPTION_COPY: Record<Role, { label: string; placeholder: string }> = {
  creator: {
    label: "Tell us about your content",
    placeholder:
      "e.g. Lifestyle and food creator in Cape Town. Mostly Instagram and TikTok, about 25k followers.",
  },
  brand: {
    label: "Tell us about your brand",
    placeholder:
      "e.g. A Joburg skincare brand looking for beauty creators for a winter launch campaign.",
  },
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}

const inputClass =
  "block w-full rounded-xl border border-blue-100 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/15 aria-[invalid=true]:border-red-400";

export function WaitlistForm() {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const [role, setRole] = useState<Role | null>(
    (state.values?.role as Role) || null,
  );
  const [descLength, setDescLength] = useState(state.values?.description.length ?? 0);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-slate-900">You&apos;re in the queue</h2>
        <p className="mt-2 max-w-sm text-slate-600">{state.message}</p>
      </div>
    );
  }

  const errors = state.fieldErrors ?? {};
  const v = state.values;
  const copy = role ? DESCRIPTION_COPY[role] : null;

  return (
    <form action={formAction} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-slate-700">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            required
            maxLength={80}
            defaultValue={v?.firstName}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            className={inputClass}
          />
          <FieldError id="firstName-error" message={errors.firstName} />
        </div>
        <div>
          <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-slate-700">
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            required
            maxLength={80}
            defaultValue={v?.lastName}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            className={inputClass}
          />
          <FieldError id="lastName-error" message={errors.lastName} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={v?.email}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
        />
        <FieldError id="email-error" message={errors.email} />
      </div>

      <fieldset aria-describedby={errors.role ? "role-error" : undefined}>
        <legend className="mb-1.5 block text-sm font-medium text-slate-700">I&apos;m joining as</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {ROLE_OPTIONS.map((opt) => {
            const selected = role === opt.value;
            return (
              <label
                key={opt.value}
                className={`relative flex cursor-pointer flex-col rounded-xl border-2 px-4 py-3.5 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-blue-600/15 ${
                  selected
                    ? "border-blue-600 bg-blue-50"
                    : "border-blue-100 bg-white hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={opt.value}
                  checked={selected}
                  onChange={() => setRole(opt.value)}
                  className="sr-only"
                />
                <span className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{opt.title}</span>
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                      selected ? "border-blue-600 bg-blue-600" : "border-blue-200"
                    }`}
                  >
                    {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                </span>
                <span className="mt-1 text-sm text-slate-600">{opt.blurb}</span>
              </label>
            );
          })}
        </div>
        <FieldError id="role-error" message={errors.role} />
      </fieldset>

      <div>
        <div className="mb-1.5 flex items-baseline justify-between">
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
            {copy ? copy.label : "Short description"}
          </label>
          <span className="text-xs text-slate-400" aria-live="polite">
            {descLength}/{DESCRIPTION_MAX}
          </span>
        </div>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          maxLength={DESCRIPTION_MAX}
          disabled={!role}
          defaultValue={v?.description}
          onChange={(e) => setDescLength(e.target.value.length)}
          placeholder={copy ? copy.placeholder : "Choose brand or creator above first."}
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "description-error" : undefined}
          className={`${inputClass} resize-none disabled:cursor-not-allowed disabled:bg-blue-50/50`}
        />
        <FieldError id="description-error" message={errors.description} />
      </div>

      {state.status === "error" && state.message && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600/30 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Joining…" : "Join the Atomic Influence waiting list"}
      </button>
      <p className="text-center text-xs text-slate-500">
        We&apos;ll only use your details to contact you about Atomic Influence.
      </p>
    </form>
  );
}
