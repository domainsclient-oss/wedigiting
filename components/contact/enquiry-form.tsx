"use client";

import { useState, type BaseSyntheticEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowUpRight, ChevronDown, CircleAlert, CircleCheck, LoaderCircle, Mail, MessageCircle, RotateCcw } from "lucide-react";
import {
  enquirySchema,
  MESSAGE_MAX,
  projectTypes,
  type EnquiryInput,
  type EnquiryValues,
} from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry-action";
import { site, whatsappLink } from "@/lib/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { buttonClasses } from "@/components/ui/link-button";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/** Form rows rise in one after another when the panel scrolls into view. */
const list: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

/** Underlined fields: no box, a hairline that an ember stroke draws across on focus. */
const fieldClasses =
  "h-12 rounded-none border-0 border-b border-paper/15 bg-transparent px-0 text-body text-paper shadow-none outline-none " +
  "placeholder:text-paper/30 focus-visible:border-paper/15 focus-visible:ring-0 focus-visible:outline-none " +
  "aria-invalid:border-destructive/60 aria-invalid:ring-0 md:text-body dark:bg-transparent dark:aria-invalid:ring-0";

type Outcome = "idle" | "not-configured" | "failed";

function composeMessage(v: EnquiryValues) {
  return [
    "Hi Wedigiting,",
    "",
    v.message,
    "",
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.company ? `Company: ${v.company}` : null,
    `Project type: ${v.projectType}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

function mailtoFor(v: EnquiryValues) {
  const subject = `Project enquiry: ${v.projectType}, from ${v.name}`;
  return `${site.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeMessage(v))}`;
}

export function EnquiryForm() {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);
  const [lastValues, setLastValues] = useState<EnquiryValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<EnquiryInput, unknown, EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", company: "", message: "" },
  });

  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;
  const errorCount = Object.keys(errors).length;

  const onValid = async (values: EnquiryValues, event?: BaseSyntheticEvent) => {
    const form = event?.target instanceof HTMLFormElement ? event.target : null;
    const website = form ? String(new FormData(form).get("website") ?? "") : "";
    setOutcome("idle");
    setLastValues(values);
    let result;
    try {
      result = await submitEnquiry({ ...values, website });
    } catch {
      // The request itself failed (offline, server unreachable).
      setOutcome("failed");
      return;
    }

    switch (result.status) {
      case "sent":
        setSentTo({ name: values.name, email: values.email });
        reset();
        return;
      case "invalid":
        for (const [field, message] of Object.entries(result.fieldErrors)) {
          setError(field as keyof EnquiryValues, { type: "server", message }, { shouldFocus: true });
        }
        return;
      default:
        setOutcome(result.status);
    }
  };

  const startOver = () => {
    setSentTo(null);
    setOutcome("idle");
  };

  // Bring a result into view and move focus to it for keyboard and screen-reader users.
  const focusResult = (el: HTMLElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sentTo ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease }}
          role="status"
          className="flex min-h-[28rem] flex-col justify-center"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-ember text-char">
            <CircleCheck className="size-7" strokeWidth={1.75} aria-hidden />
          </span>
          <h3 ref={focusResult} tabIndex={-1} className="head mt-8 scroll-mt-28 outline-none">
            Thank you, {sentTo.name.split(" ")[0]}. <span className="text-ember">It&apos;s with us.</span>
          </h3>
          <p className="mt-5 max-w-[44ch] text-body text-paper/75">
            Your enquiry has been sent to the Wedigiting team. We&apos;ll reply to{" "}
            <span className="font-medium text-paper">{sentTo.email}</span>.
          </p>
          <button
            type="button"
            onClick={startOver}
            className="link-line mt-10 inline-flex w-fit items-center gap-2 text-body text-paper/80 hover:text-paper"
          >
            <RotateCcw className="size-4" aria-hidden /> Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          variants={list}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.15 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          noValidate
          onSubmit={handleSubmit(onValid)}
          aria-labelledby="enquiry-title"
          aria-describedby="enquiry-required"
          className="relative grid gap-9"
        >
          <motion.div variants={item} className="flex items-end justify-between gap-6 border-b border-paper/10 pb-6">
            <div>
              <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-ember uppercase">Project enquiry</p>
              <h3 id="enquiry-title" className="mt-2 text-lead font-medium tracking-[-0.02em] text-paper">
                Tell us what you&apos;re imagining
              </h3>
            </div>
            <p id="enquiry-required" className="shrink-0 text-small text-paper/50">
              <span className="text-ember" aria-hidden>
                *
              </span>{" "}
              Required
            </p>
          </motion.div>

          {/* Summary of client-side problems, announced once per attempt */}
          <AnimatePresence>
            {submitCount > 0 && errorCount > 0 && (
              <motion.div
                key="invalid"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="-my-3 overflow-hidden"
              >
                <p role="alert" className="flex items-start gap-3 border-l-2 border-destructive bg-paper/[0.04] p-4 text-small text-paper">
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                  Please check the {errorCount > 1 ? `${errorCount} highlighted fields` : "highlighted field"} and try
                  again.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div variants={item} className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
            <Field id="enq-name" label="Full name" required error={errors.name?.message}>
              <Input
                id="enq-name"
                autoComplete="name"
                placeholder="Your name"
                aria-required
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "enq-name-error" : undefined}
                className={fieldClasses}
                {...register("name")}
              />
            </Field>
            <Field id="enq-email" label="Email address" required error={errors.email?.message}>
              <Input
                id="enq-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "enq-email-error" : undefined}
                className={fieldClasses}
                {...register("email")}
              />
            </Field>
          </motion.div>

          <motion.div variants={item} className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
            <Field id="enq-company" label="Company name" hint="Optional" error={errors.company?.message}>
              <Input
                id="enq-company"
                autoComplete="organization"
                placeholder="Where you work, if anywhere"
                aria-invalid={!!errors.company}
                aria-describedby={errors.company ? "enq-company-error" : undefined}
                className={fieldClasses}
                {...register("company")}
              />
            </Field>
            <Field id="enq-type" label="Project type" required error={errors.projectType?.message}>
              <select
                id="enq-type"
                required
                defaultValue=""
                aria-required
                aria-invalid={!!errors.projectType}
                aria-describedby={errors.projectType ? "enq-type-error" : undefined}
                className={cn(
                  fieldClasses,
                  // Same size the text inputs render at, so the row reads as one.
                  "w-full cursor-pointer appearance-none border-b pr-8 text-base invalid:text-paper/30 md:text-sm",
                  "[&>option]:bg-char-2 [&>option]:text-paper",
                )}
                {...register("projectType")}
              >
                <option value="" disabled hidden>
                  Choose one
                </option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-paper/50 transition-[rotate,color] duration-300 group-focus-within/field:rotate-180 group-focus-within/field:text-ember"
              />
            </Field>
          </motion.div>

          <motion.div variants={item}>
            <Field
              id="enq-message"
              label="Project message"
              required
              error={errors.message?.message}
              hint={`${messageLength} / ${MESSAGE_MAX}`}
            >
              <Textarea
                id="enq-message"
                rows={5}
                placeholder="What are you building, who is it for, and when would you like to launch?"
                aria-required
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "enq-message-error" : undefined}
                className={cn(fieldClasses, "field-sizing-fixed min-h-36 resize-y py-3 leading-relaxed")}
                {...register("message")}
              />
            </Field>
          </motion.div>

          {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="enq-website">Website</label>
            <input id="enq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {/* Real delivery outcomes from the server */}
          <AnimatePresence mode="wait">
            {outcome !== "idle" && lastValues && (
              <motion.div
                key={outcome}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
              >
                <div
                  ref={focusResult}
                  tabIndex={-1}
                  role="alert"
                  className="scroll-mt-28 border-l-2 border-ember bg-paper/[0.04] p-5 outline-none"
                >
                  <p className="flex items-start gap-3 text-body font-medium text-paper">
                    <CircleAlert className="mt-1 size-4 shrink-0 text-ember" aria-hidden />
                    {outcome === "not-configured"
                      ? "Your enquiry has not been sent. Our online form isn't connected yet."
                      : "Something went wrong and your enquiry was not sent."}
                  </p>
                  <p className="mt-2 pl-7 text-small text-paper/70">
                    {outcome === "not-configured"
                      ? "Your details are still here. Send them to us directly in one click:"
                      : "Your details are still here. Try again, or reach us directly:"}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 pl-7 text-small">
                    <a href={mailtoFor(lastValues)} className="link-line inline-flex items-center gap-2 text-paper">
                      <Mail className="size-4" aria-hidden /> Email it to {site.email.display}
                    </a>
                    <a
                      href={whatsappLink(composeMessage(lastValues))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line inline-flex items-center gap-2 text-paper"
                    >
                      <MessageCircle className="size-4" aria-hidden /> Send on WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div variants={item} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[30ch] text-small text-paper/50">
              Prefer to talk?{" "}
              <a href={site.phone.href} className="link-line whitespace-nowrap text-paper/80 hover:text-paper">
                Call {site.phone.display}
              </a>
            </p>
            <Magnetic strength={0.18} className="w-full sm:w-auto">
              <button
                type="submit"
                disabled={isSubmitting}
                className={buttonClasses({
                  variant: "ember",
                  size: "lg",
                  className: "h-16 w-full gap-4 px-8 text-lead whitespace-nowrap sm:w-auto",
                })}
              >
                {isSubmitting ? (
                  <>
                    <span>Sending</span>
                    <LoaderCircle className="size-5 animate-spin" aria-hidden />
                  </>
                ) : (
                  <>
                    <span>Send enquiry</span>
                    <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full bg-char text-paper transition-colors duration-500 ease-[var(--ease)] group-hover/btn:bg-ember group-hover/btn:text-char">
                      <ArrowUpRight
                        className="size-4 transition-transform duration-500 ease-[var(--ease)] group-hover/btn:translate-x-[150%] group-hover/btn:-translate-y-[150%]"
                        aria-hidden
                      />
                      <ArrowUpRight
                        className="absolute size-4 -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[var(--ease)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                        aria-hidden
                      />
                    </span>
                  </>
                )}
              </button>
            </Magnetic>
          </motion.div>
          <p className="sr-only" aria-live="polite">
            {isSubmitting ? "Sending your enquiry." : ""}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */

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
        {hint && <span className="tracking-normal normal-case text-paper/40 tabular-nums">{hint}</span>}
      </Label>
      <div className="relative">
        {children}
        {/* Focus stroke drawn from the left */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember transition-transform duration-500 ease-[var(--ease)] group-focus-within/field:scale-x-100"
        />
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1.5 text-small text-destructive"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
