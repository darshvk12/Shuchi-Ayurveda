"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Arrow } from "./icons";

type FieldName = "name" | "email" | "phone" | "subject" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim() && !/^\+?[\d\s()-]{7,18}$/.test(v.phone.trim())) e.phone = "Please enter a valid contact number.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

const inputCls =
  "peer block w-full rounded-none border-0 border-b bg-transparent px-0 pt-[26px] pb-[10px] font-sans text-[16px] leading-[1.5] text-cream outline-none transition-colors duration-300 placeholder:text-transparent autofill:shadow-[inset_0_0_0_1000px_#143627] autofill:[-webkit-text-fill-color:#f7f0e3]";

// The label rests on the line like a placeholder, then lifts into a small gold caption on focus or once filled.
const labelCls =
  "pointer-events-none absolute top-[26px] left-0 max-w-full origin-left truncate text-[16px] leading-[1.5] font-normal tracking-normal text-cream/55 normal-case transition-all duration-300 ease-brand peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:tracking-[.24em] peer-focus:text-gold-light peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:tracking-[.24em] peer-[:not(:placeholder-shown)]:text-gold-light peer-[:not(:placeholder-shown)]:uppercase";

function Field({
  name,
  label,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  autoComplete,
  required = false,
  multiline = false,
}: {
  name: FieldName;
  label: string;
  value: string;
  error?: string;
  onChange: (name: FieldName, value: string) => void;
  onBlur: (name: FieldName) => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const id = `cf-${name}`;
  const shared = {
    id,
    name,
    value,
    required,
    autoComplete,
    placeholder: label,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
    onBlur: () => onBlur(name),
    className: `${inputCls} ${error ? "border-b-[#f0a69a]" : "border-b-gold-light/30 hover:border-b-gold-light/60"}${multiline ? " min-h-[140px] resize-y" : ""}`,
  };
  return (
    <div className={multiline ? "sm:col-span-2" : undefined}>
      <div className="relative">
      {multiline ? (
        <textarea {...shared} rows={4} onChange={(e) => onChange(name, e.target.value)} />
      ) : (
        <input {...shared} type={type} onChange={(e) => onChange(name, e.target.value)} />
      )}
      <label htmlFor={id} className={labelCls}>
        {label}
        {required ? <span className="text-gold"> *</span> : <span className="text-cream/35 normal-case"> (optional)</span>}
      </label>
      {/* gold underline that draws in from the left on focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-light transition-transform duration-500 ease-brand peer-focus:scale-x-100"
      />
      </div>
      <p id={`${id}-err`} role={error ? "alert" : undefined} className={`mt-[6px] min-h-[18px] text-[12.5px] leading-[18px] text-[#f0a69a] ${error ? "" : "invisible"}`}>
        {error ?? " "}
      </p>
    </div>
  );
}

const MESSAGE_MAX = 1000;

/** Message box: a framed, auto-growing text area with a caption, helper prompt and character count. */
function MessageField({
  value,
  error,
  onChange,
  onBlur,
}: {
  value: string;
  error?: string;
  onChange: (name: FieldName, value: string) => void;
  onBlur: (name: FieldName) => void;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // grow with the content instead of showing a scrollbar or resize handle
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return (
    <div className="mt-[6px] sm:col-span-2">
      <label htmlFor="cf-message" className="block text-[11px] leading-[1.5] font-bold tracking-[.24em] text-gold-light uppercase">
        Message<span className="text-gold"> *</span>
      </label>
      <div
        className={`relative mt-[12px] overflow-hidden rounded-[4px] border bg-cream/[.04] transition-[border-color,background-color,box-shadow] duration-300 ease-brand focus-within:bg-cream/[.07] ${
          error
            ? "border-[#f0a69a]"
            : "border-gold-light/25 hover:border-gold-light/50 focus-within:border-gold-light/80 focus-within:shadow-[0_0_0_4px_rgba(236,217,168,.08)]"
        }`}
      >
        <textarea
          ref={ref}
          id="cf-message"
          name="message"
          value={value}
          required
          rows={5}
          maxLength={MESSAGE_MAX}
          placeholder="Tell us about your wellness concern, a product question, or how we can help…"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "cf-message-err" : undefined}
          onChange={(e) => onChange("message", e.target.value)}
          onBlur={() => onBlur("message")}
          className="peer block max-h-[340px] min-h-[150px] w-full resize-none overflow-y-auto border-0 bg-transparent px-[18px] py-[16px] font-sans text-[16px] leading-[1.65] text-cream outline-none placeholder:text-cream/40"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-light transition-transform duration-500 ease-brand peer-focus:scale-x-100"
        />
      </div>
      <div className="mt-[8px] flex items-start justify-between gap-4 text-[12.5px] leading-[18px]">
        <p id="cf-message-err" role={error ? "alert" : undefined} className={`m-0 min-h-[18px] text-[#f0a69a] ${error ? "" : "invisible"}`}>
          {error ?? "\u00a0"}
        </p>
        <span className="flex-none text-cream/45 tabular-nums">
          {value.length} / {MESSAGE_MAX}
        </span>
      </div>
    </div>
  );
}

export default function ContactForm({ whatsapp }: { whatsapp: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = validate(values);
  const show = (n: FieldName) => (submitted || touched[n] ? errors[n] : undefined);

  const onChange = (name: FieldName, value: string) => {
    setSent(false);
    setValues((v) => ({ ...v, [name]: value }));
  };
  const onBlur = (name: FieldName) => setTouched((t) => ({ ...t, [name]: true }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const first = (Object.keys(errors) as FieldName[])[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const v = values;
    const details = [
      `Name: ${v.name.trim()}`,
      `Email: ${v.email.trim()}`,
      v.phone.trim() ? `Phone: ${v.phone.trim()}` : "",
      v.subject.trim() ? `Subject: ${v.subject.trim()}` : "",
    ].filter(Boolean);
    const text = ["Hello Shuchi Ayurveda,", "", ...details, "", v.message.trim()].join("\n");
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  const field = { onChange, onBlur };

  return (
    <form className="form" data-r="" noValidate onSubmit={onSubmit}>
      <h3>Send us a message</h3>
      <p>Share a few details so our counsellors can guide you better.</p>

      <div className="mt-[30px] grid gap-x-[26px] gap-y-[10px] sm:grid-cols-2">
        <Field name="name" label="Full name" value={values.name} error={show("name")} autoComplete="name" required {...field} />
        <Field name="email" label="Email" type="email" value={values.email} error={show("email")} autoComplete="email" required {...field} />
        <Field name="phone" label="Contact number" type="tel" value={values.phone} error={show("phone")} autoComplete="tel" {...field} />
        <Field name="subject" label="Subject" value={values.subject} error={show("subject")} {...field} />
        <MessageField value={values.message} error={show("message")} {...field} />
      </div>

      <div className="mt-[22px] flex flex-wrap items-center gap-x-6 gap-y-4">
        <button className="btn" type="submit">
          Send via WhatsApp <Arrow />
        </button>
        <p role="status" aria-live="polite" className="m-0 flex-1 basis-[220px] text-[13.5px] leading-[1.55] text-gold-light">
          {sent && "WhatsApp has opened in a new tab with your message — press send there to reach our wellness desk."}
        </p>
      </div>

      <small className="hint">
        Submitting opens WhatsApp with your message ready to send to our wellness desk. By submitting, you agree to our{" "}
        <a href="/privacy-policy" style={{ textDecoration: "underline" }}>Privacy Policy</a> and{" "}
        <a href="/terms-and-conditions" style={{ textDecoration: "underline" }}>Terms &amp; Conditions</a>.
      </small>
    </form>
  );
}
