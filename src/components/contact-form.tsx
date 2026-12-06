"use client";

import { useActionState, useEffect, useState } from "react";
import { Send } from "lucide-react";
import type { ActionState } from "@/lib/types";
import { Button } from "./ui/button";
import { Input, Textarea } from "./ui/input";

const emptyFields = { name: "", email: "", subject: "", message: "" };

async function submitContact(_previous: ActionState, form: FormData): Promise<ActionState> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form)),
    });
    const result = await response.json();
    return response.ok && result.success ? { success: "Thanks. Your message was received." }
      : { error: result.error || "Unable to send your message. Please try again." };
  } catch {
    return { error: "Unable to send your message. Please try again or use the email link." };
  }
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, {});
  const [fields, setFields] = useState(emptyFields);

  useEffect(() => {
    if (state.success) setFields(emptyFields);
  }, [state]);

  return <form action={action} className="contact-form contact-panel">
    <h3>Send a message</h3>
    <fieldset className="contact-fields" disabled={pending}>
      <div className="form-pair">
        <label>Name<Input name="name" placeholder="Your name" autoComplete="name" maxLength={100} required value={fields.name} onChange={e => setFields({ ...fields, name: e.target.value })} /></label>
        <label>Email address<Input name="email" placeholder="you@example.com" autoComplete="email" type="email" maxLength={254} required value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })} /></label>
      </div>
      <label>Subject<Input name="subject" placeholder="Full-stack role or project collaboration" maxLength={120} required value={fields.subject} onChange={e => setFields({ ...fields, subject: e.target.value })} /></label>
      <label>Message<Textarea name="message" placeholder="Tell me a little about your project or opportunity" required minLength={10} maxLength={1860} value={fields.message} onChange={e => setFields({ ...fields, message: e.target.value })} /></label>
      <div hidden aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </fieldset>
    <Button type="submit" variant="accent" disabled={pending}>{pending ? "Sending…" : "Send message"} <Send aria-hidden="true" /></Button>
    {state.error && <p className="form-error" role="alert">{state.error}</p>}
    {state.success && <p className="form-success" role="status">{state.success}</p>}
  </form>;
}
