"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { sendMessage, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle", message: "" };

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="text-destructive">
      ! {error}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message);
      formRef.current?.reset();
    }
  }, [state]);

  const errors = state.fieldErrors ?? {};

  return (
    <form ref={formRef} action={formAction} className="max-w-xl space-y-5" noValidate>
      <div className="space-y-1">
        <Label htmlFor="name">NAME:</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        <FieldError id="name-error" error={errors.name} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="email">EMAIL:</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        <FieldError id="email-error" error={errors.email} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="message">MESSAGE:</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        <FieldError id="message-error" error={errors.message} />
      </div>

      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "TRANSMITTING..." : "[ SEND ]"}
        </Button>
        <p aria-live="polite" className={state.status === "error" ? "text-destructive" : ""}>
          {state.status !== "idle" && state.message}
        </p>
      </div>
    </form>
  );
}
