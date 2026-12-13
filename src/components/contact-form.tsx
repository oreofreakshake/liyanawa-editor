"use client";

import Link from "next/link";
import { type FormEvent, type ReactNode, useState } from "react";
import { links } from "@/links";

export const field =
  "h-11 w-full rounded-xl border border-[#ebe8e4] bg-white px-3.5 text-[16px] outline-none transition-[border-color,box-shadow] placeholder:text-[#a8a29e] focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)]";

const sizes = [
  "1 to 10",
  "11 to 50",
  "51 to 200",
  "201 to 1,000",
  "More than 1,000",
];

const topics = [
  "Liyanawa for my organisation",
  "API for our product",
  "Running on our own servers",
  "Something else",
];

export function Field({
  label,
  name,
  children,
  className = "",
}: {
  label: string;
  name: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block pb-2 text-[15px] leading-[18px]">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Select({
  name,
  options,
  required = true,
}: {
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <span className="relative block">
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className={`${field} appearance-none pe-10 invalid:text-[#a8a29e]`}
      >
        <option value="" disabled>
          Choose one
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-[#777169]"
      >
        <path
          d="m4 6 4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = `${get("first")} ${get("last")}`.trim();
    const body = [
      `Name: ${name}`,
      `Email: ${get("email")}`,
      `Organisation: ${get("organisation")}`,
      `Team size: ${get("size")}`,
      `Interested in: ${get("topic")}`,
      "",
      get("message"),
    ].join("\n");
    const subject = `${get("topic")}: ${get("organisation")}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rise">
        <h1 className="text-[36px] leading-[42px] font-light">
          Thanks for getting in touch
        </h1>
        <p className="mt-3 text-[15px] leading-[22px] text-[#777169]">
          Send the email that just opened and we will reply within one working
          day. If nothing opened, write to us at{" "}
          <a href={`mailto:${links.email}`} className="text-black underline">
            {links.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 text-[15px] underline underline-offset-4"
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rise">
      <h1 className="text-[32px] leading-[38px] font-light md:text-[36px] md:leading-[42px]">
        Talk to our team
      </h1>
      <p className="mt-2 text-[15px] leading-[22px] text-[#777169]">
        Fill out the form and we will get back to you within one working day.
      </p>
      <div className="mt-10 grid gap-x-3 gap-y-5 sm:grid-cols-2">
        <Field label="First name" name="first">
          <input
            name="first"
            id="first"
            required
            autoComplete="given-name"
            className={field}
          />
        </Field>
        <Field label="Last name" name="last">
          <input
            name="last"
            id="last"
            required
            autoComplete="family-name"
            className={field}
          />
        </Field>
        <Field label="Work email" name="email" className="sm:col-span-2">
          <input
            name="email"
            id="email"
            type="email"
            required
            autoComplete="email"
            className={field}
          />
        </Field>
        <Field
          label="Organisation"
          name="organisation"
          className="sm:col-span-2"
        >
          <input
            name="organisation"
            id="organisation"
            required
            autoComplete="organization"
            className={field}
          />
        </Field>
        <Field label="Team size" name="size">
          <Select name="size" options={sizes} />
        </Field>
        <Field label="Interested in" name="topic">
          <Select name="topic" options={topics} />
        </Field>
        <Field
          label="How can we help?"
          name="message"
          className="sm:col-span-2"
        >
          <textarea
            name="message"
            id="message"
            rows={4}
            className={`${field} h-auto resize-none py-3 leading-[22px]`}
          />
        </Field>
      </div>
      <button
        type="submit"
        className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-full bg-black text-[16px] text-white transition-[background-color] hover:bg-[#292524] active:scale-[0.98]"
      >
        Send
      </button>
      <p className="mt-6 text-center text-[14px] text-[#777169]">
        Need help with Liyanawa?{" "}
        <Link href="/docs" className="text-black underline underline-offset-4">
          Visit the help centre
        </Link>
      </p>
    </form>
  );
}
