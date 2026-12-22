"use server";

export type Role = "brand" | "creator";

export type WaitlistState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"firstName" | "lastName" | "email" | "role" | "description", string>>;
  values?: {
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    description: string;
  };
};

import { DESCRIPTION_MAX } from "./constants";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const values = {
    firstName: text(formData, "firstName"),
    lastName: text(formData, "lastName"),
    email: text(formData, "email").toLowerCase(),
    role: text(formData, "role"),
    description: text(formData, "description"),
  };

  const fieldErrors: WaitlistState["fieldErrors"] = {};
  if (!values.firstName) fieldErrors.firstName = "Please enter your first name.";
  else if (values.firstName.length > 80) fieldErrors.firstName = "That's a bit long.";
  if (!values.lastName) fieldErrors.lastName = "Please enter your last name.";
  else if (values.lastName.length > 80) fieldErrors.lastName = "That's a bit long.";
  if (!EMAIL_RE.test(values.email) || values.email.length > 254)
    fieldErrors.email = "Please enter a valid email address.";
  if (values.role !== "brand" && values.role !== "creator")
    fieldErrors.role = "Choose whether you're joining as a brand or a creator.";
  if (!values.description) fieldErrors.description = "Please add a short description.";
  else if (values.description.length > DESCRIPTION_MAX)
    fieldErrors.description = `Keep it under ${DESCRIPTION_MAX} characters.`;

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("Waitlist: Supabase environment variables are missing.");
    return { status: "error", message: "Sign-ups are temporarily unavailable. Please try again later.", values };
  }

  try {
    const res = await fetch(`${url}/rest/v1/atomic_influence`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        first_name: values.firstName,
        last_name: values.lastName,
        email_address: values.email,
        role: values.role,
        description: values.description,
      }),
      cache: "no-store",
    });

    if (res.status === 409) {
      return {
        status: "success",
        message: "You're already on the list. We'll be in touch soon.",
      };
    }
    if (!res.ok) {
      console.error("Waitlist insert failed:", res.status, await res.text());
      return { status: "error", message: "Something went wrong. Please try again.", values };
    }
  } catch (err) {
    console.error("Waitlist insert error:", err);
    return { status: "error", message: "Something went wrong. Please try again.", values };
  }

  return {
    status: "success",
    message: `Thanks, ${values.firstName}! You're on the list. We'll let you know as soon as the doors open.`,
  };
}
