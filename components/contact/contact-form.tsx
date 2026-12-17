"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, CircleAlert, CircleCheck, MessageCircle, RotateCcw } from "lucide-react";
import { contactSchema, serviceOptions, type ContactValues } from "@/lib/contact-schema";
import { site, whatsappLink } from "@/lib/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { buttonClasses } from "@/components/ui/link-button";
import { cn } from "@/lib/utils";

/*
 * No email/CRM backend is configured yet, so this form does NOT send anything
 * itself. On a valid submit it prepares the enquiry and hands it to the
 * visitor's email app (mailto) or WhatsApp. To deliver enquiries directly,
 * replace `handOff` with a call to a Server Action or Route Handler that
 * forwards the data to your email provider, then update the success copy.
 */

type Status = "idle" | "ready" | "error";

/** Underlined fields, matching the home enquiry form: an ember stroke draws across on focus. */
const fieldClasses =
  "h-12 rounded-none border-0 border-b border-paper/15 bg-transparent px-0 text-body text-paper shadow-none outline-none " +
  "placeholder:text-paper/30 focus-visible:border-paper/15 focus-visible:ring-0 focus-visible:outline-none " +
  "aria-invalid:border-destructive/60 aria-invalid:ring-0 md:text-body dark:bg-transparent dark:aria-invalid:ring-0";

function composeMessage(v: ContactValues) {
  const service = serviceOptions.find((o) => o.value === v.service)?.label ?? v.service;
  return [
    `Hi Wedigiting,`,
    ``,
    v.message,
    ``,
    `From: ${v.name}`,
    `Email: ${v.email}`,
    v.phone ? `Phone: ${v.phone}` : null,
    `Service: ${service}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

function mailtoFor(v: ContactValues) {
  const service = serviceOptions.find((o) => o.value === v.service)?.label ?? "a project";
  const subject = `Project enquiry: ${service}, from ${v.name}`;
  return `${site.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeMessage(v))}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);

  // Runs when the confirmation mounts (after the form's exit animation): bring it
  // into view and move focus to it for keyboard and screen-reader users.
  const focusResult = (el: HTMLHeadingElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", service: "", message: "" },
  });

  // Pre-select a service when arriving from an "Enquire about …" link.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && serviceOptions.some((o) => o.value === requested)) {
      setValue("service", requested);
    }
  }, [setValue]);

  const handOff = (values: ContactValues) => {
    try {
      window.location.assign(mailtoFor(values));
      setSubmitted(values);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };

  const onInvalid = () => setStatus("error");

  const startOver = () => {
    reset();
    setSubmitted(null);
    setStatus("idle");
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "ready" && submitted ? (
          <motion.div
            key="ready"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="py-4 md:py-6"
          >
            <CircleCheck className="size-10 text-ember" strokeWidth={1.5} aria-hidden />
            <h2 ref={focusResult} tabIndex={-1} className="head mt-6 scroll-mt-28 outline-none">Almost there, {submitted.name.split(" ")[0]}.</h2>
            <p className="mt-5 max-w-lg text-body">
              We&apos;ve prepared your enquiry and opened it in your email app, addressed to{" "}
              <span className="font-medium">{site.email.display}</span>. Press send there and it will reach us. Nothing has
              been sent yet.
            </p>
            <p className="mt-3 max-w-lg text-body">
              Didn&apos;t open? Use one of the options below instead.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={mailtoFor(submitted)} className={buttonClasses({ variant: "ember" })}>
                Open email again <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a
                href={whatsappLink(composeMessage(submitted))}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "paper" })}
              >
                <MessageCircle className="size-4" aria-hidden /> Send via WhatsApp
              </a>
              <button type="button" onClick={startOver} className="link-line inline-flex h-12 items-center gap-2 px-1 text-body">
                <RotateCcw className="size-4" aria-hidden /> Start a new enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            noValidate
            onSubmit={handleSubmit(handOff, onInvalid)}
            aria-describedby="form-note"
            className="grid gap-9"
          >
            <AnimatePresence>
              {status === "error" && Object.keys(errors).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="overflow-hidden"
                >
                  <div className="flex items-start gap-3 border-l-2 border-destructive bg-paper/[0.04] p-4 text-small text-paper">
                    <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                    <p>
                      Please check the highlighted field{Object.keys(errors).length > 1 ? "s" : ""} and try again.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {status === "error" && Object.keys(errors).length === 0 && (
              <div role="alert" className="flex items-start gap-3 border-l-2 border-ember bg-paper/[0.04] p-4 text-small text-paper">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                <p>
                  We couldn&apos;t open your email app. Please email us at{" "}
                  <a href={site.email.href} className="underline">{site.email.display}</a> or call{" "}
                  <a href={site.phone.href} className="underline">{site.phone.display}</a>.
                </p>
              </div>
            )}

            <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
              <Field id="name" label="Name" required error={errors.name?.message}>
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={fieldClasses}
                  {...register("name")}
                />
              </Field>
              <Field id="email" label="Email" required error={errors.email?.message}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@company.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClasses}
                  {...register("email")}
                />
              </Field>
            </div>

            <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
              <Field id="phone" label="Phone" hint="Optional" error={errors.phone?.message}>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={fieldClasses}
                  {...register("phone")}
                />
              </Field>
              <Field id="service" label="Service" required error={errors.service?.message}>
                <div className="relative">
                  <select
                    id="service"
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? "service-error" : undefined}
                    className={cn(
                      fieldClasses,
                      "w-full appearance-none pr-10 [&>option]:bg-char-2 [&>option]:text-paper",
                    )}
                    {...register("service")}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {serviceOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-paper/50" aria-hidden />
                </div>
              </Field>
            </div>

            <Field id="message" label="Message" required error={errors.message?.message}>
              <Textarea
                id="message"
                rows={6}
                placeholder="Tell us about your business, your goals and your timeline."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={cn(fieldClasses, "field-sizing-fixed min-h-36 resize-y py-3 leading-relaxed")}
                {...register("message")}
              />
            </Field>

            <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p id="form-note" className="max-w-sm text-small text-paper/50">
                Submitting opens your email app with this enquiry pre-filled, ready for you to send.
              </p>
              <button type="submit" disabled={isSubmitting} className={buttonClasses({ variant: "ember", size: "lg", className: "h-16 px-8 whitespace-nowrap" })}>
                Prepare my enquiry
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group/field grid gap-1">
      <Label
        htmlFor={id}
        className="justify-between text-[0.75rem] font-medium tracking-[0.14em] text-paper/55 uppercase transition-colors duration-300 group-focus-within/field:text-ember"
      >
        <span>
          {label}
          {required && (
            <span className="text-ember" aria-hidden>
              {" "}*
            </span>
          )}
        </span>
        {hint && <span className="tracking-normal normal-case text-paper/40">{hint}</span>}
      </Label>
      <div className="relative">
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember transition-transform duration-500 ease-[var(--ease)] group-focus-within/field:scale-x-100"
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-small text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
