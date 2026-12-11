"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { signIn } from "@/app/admin/actions";
import { FieldError, Notice, SubmitButton } from "@/components/admin/ui";

export function LoginForm() {
  const [state, action] = useActionState(signIn, null);
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="space-y-5" noValidate>
      {state && !state.ok && <Notice tone="error">{state.error}</Notice>}
      <div>
        <label htmlFor="email" className="mb-2 block text-sm">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" aria-invalid={state?.fieldErrors?.email ? true : undefined} />
        <FieldError message={state?.fieldErrors?.email} />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm">Password</label>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required className="field pr-12" />
          <button type="button" onClick={() => setShow((v) => !v)} className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-fg" aria-label={show ? "Hide password" : "Show password"}>
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>
      <SubmitButton className="h-12 w-full">Sign in</SubmitButton>
    </form>
  );
}
