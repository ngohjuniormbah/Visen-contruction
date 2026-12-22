"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { CircleCheck, Mail, Phone } from "lucide-react";
import { bookConsultation } from "@/app/actions";
import { services, slots } from "@/lib/catalog";

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const Icon = type === "email" ? Mail : type === "tel" ? Phone : null;
  return (
    <label className="field">
      {label}
      <span className="relative block">
        {Icon && (
          <Icon
            aria-hidden="true"
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2"
          />
        )}
        <input
          className={Icon ? "pl-10" : ""}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={
            name === "company"
              ? "organization"
              : name === "phone"
                ? "tel"
                : name
          }
          maxLength={
            name === "phone"
              ? 50
              : name === "email"
                ? 254
                : name === "company"
                  ? 200
                  : 120
          }
        />
      </span>
    </label>
  );
}
export default function BookingForm({
  compact = false,
  initialScope,
}: {
  compact?: boolean;
  initialScope?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  function goTo(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return (
    <form
      className="booking-flow"
      onChange={() => {
        if (status === "saved" || status === "error") setStatus("idle");
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        if (status === "sending" || status === "saved") return;
        if (!compact && step === 1) {
          goTo(2);
          return;
        }
        const form = e.currentTarget;
        const data = new FormData(form);
        setStatus("sending");
        try {
          const problem = await bookConsultation(data);
          if (problem) {
            setError(problem);
            setStatus("error");
            return;
          }
          if (compact) form.reset();
          setStatus("saved");
        } catch {
          setError("Your request could not be saved. Please try again.");
          setStatus("error");
        }
      }}
    >
      {!compact && (
        <div className="booking-progress">
          <span aria-current={step === 1 ? "step" : undefined}>
            1 · Project details
          </span>
          <span aria-current={step === 2 ? "step" : undefined}>
            2 · Contact details
          </span>
        </div>
      )}
      <h3 className="sr-only" ref={heading} tabIndex={-1}>
        {compact
          ? "Quick request"
          : step === 1
            ? "Project details"
            : "Contact details"}
      </h3>
      <fieldset hidden={!compact && step === 2} className="booking-fields">
        <label className="field">
          {compact ? "Project type" : "Service scope"}
          <select
            key={initialScope}
            name="scope"
            defaultValue={services[Number(initialScope)] || services[0]}
          >
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
        <label className="field">
          {compact ? "Preferred date" : "Preferred consultation date"}
          <input name="date" type="date" min={today} required />
        </label>
        {!compact && (
          <>
            <fieldset className="md:col-span-2">
              <legend className="font-label text-label-lg mb-2">
                Select time window (Pacific time)
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {slots.map((slot, i) => (
                  <label key={slot} className="cursor-pointer">
                    <input
                      className="sr-only peer"
                      type="radio"
                      name="slot"
                      value={slot}
                      defaultChecked={i === 0}
                    />
                    <span className="slot">{slot}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="field md:col-span-2">
              Project brief &amp; site location
              <textarea
                rows={4}
                name="brief"
                maxLength={4000}
                placeholder="Outline approximate square footage, site address, and target groundbreaking quarter."
              />
            </label>
          </>
        )}
      </fieldset>
      <fieldset
        hidden={!compact && step === 1}
        disabled={!compact && step === 1}
        className="booking-fields"
      >
        <Field
          label="Full name"
          name="name"
          placeholder="Marcus Vance"
          required
        />
        {!compact && (
          <Field
            label="Company or organization"
            name="company"
            placeholder="Ridgecrest Development Group"
          />
        )}
        <Field
          label="Work email"
          name="email"
          type="email"
          placeholder="m.vance@ridgecrestdev.com"
          required
        />
        {!compact && (
          <Field
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="Your phone number"
            required
          />
        )}
      </fieldset>
      {status === "saved" && (
        <p role="status" className="notice md:col-span-2">
          <CircleCheck size={19} />
          Consultation request received for review by the estimating desk.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="md:col-span-2 text-light-error">
          {error}
        </p>
      )}
      <div className="md:col-span-2 flex flex-wrap gap-4 items-center justify-end">
        {compact && (
          <Link
            className="mr-auto text-label-lg font-label text-light-primary hover:underline"
            href="/contact-book"
          >
            Open full scheduling page →
          </Link>
        )}
        {!compact && step === 2 && (
          <button
            type="button"
            className="mr-auto underline"
            disabled={status === "sending"}
            onClick={() => goTo(1)}
          >
            Back to project details
          </button>
        )}
        <button
          disabled={status === "sending" || status === "saved"}
          className="primary"
          type="submit"
        >
          {status === "sending"
            ? "Sending…"
            : status === "saved"
              ? "Request received"
              : compact
                ? "Confirm Booking Request"
                : step === 1
                  ? "Continue to contact details →"
                  : "Confirm Consultation Booking"}
        </button>
      </div>
    </form>
  );
}
