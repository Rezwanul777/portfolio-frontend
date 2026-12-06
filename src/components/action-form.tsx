"use client";

import { useActionState, type ReactNode } from "react";
import type { ActionState } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function ActionForm({ action, children, submit, preserveFields = true, variant = "default" }: {
  action: (state: ActionState, form: FormData) => Promise<ActionState>;
  children: ReactNode;
  submit: string;
  preserveFields?: boolean;
  variant?: "default" | "danger";
}) {
  const [state, submitAction, pending] = useActionState(action, {});

  return <form action={submitAction} className="admin-form"
    onReset={event => { if (preserveFields) event.preventDefault(); }}>
    <fieldset className="admin-fields" disabled={pending}>{children}</fieldset>
    {state.error && <p className="form-error" role="alert">{state.error}</p>}
    {state.success && <p className="form-success" role="status">{state.success}</p>}
    <Button variant={variant} type="submit" disabled={pending}>{pending ? "Please wait…" : submit}</Button>
  </form>;
}
