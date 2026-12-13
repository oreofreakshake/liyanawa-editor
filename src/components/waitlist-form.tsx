"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Field, field, Select } from "@/components/contact-form";
import { links } from "@/links";
import { joinWaitlist, waitlistOpen } from "@/waitlist";

const places = [
  "Text editor in Windows",
  "Text editor in Mac",
  "Phone",
  "Browser",
];

export function WaitlistForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    setState("sending");
    try {
      await joinWaitlist({
        name: get("name"),
        email: get("email"),
        organisation: get("organisation"),
        writes_in: get("place"),
      });
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="rise">
        <h1 className="text-[36px] leading-[42px] font-light">
          You're on the list
        </h1>
        <p className="mt-3 text-[15px] leading-[22px] text-[#777169]">
          We will email you when Liyanawa is ready for you. Until then, the
          editor is free to use.
        </p>
        <Link
          href="/write"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-black px-6 text-[16px] text-white transition-[background-color] hover:bg-[#292524]"
        >
          Open the editor
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rise">
      <h1 className="text-[32px] leading-[38px] font-light md:text-[36px] md:leading-[42px]">
        Join the waitlist
      </h1>
      <p className="mt-2 text-[15px] leading-[22px] text-[#777169]">
        Be first to get Liyanawa where you write. The{" "}
        <Link href="/write" className="text-black underline underline-offset-4">
          editor
        </Link>{" "}
        is free to use now.
      </p>
      <div className="mt-10 grid gap-y-5">
        <Field label="Name" name="name">
          <input
            name="name"
            id="name"
            required
            maxLength={200}
            autoComplete="name"
            className={field}
          />
        </Field>
        <Field label="Email" name="email">
          <input
            name="email"
            id="email"
            type="email"
            required
            maxLength={320}
            autoComplete="email"
            className={field}
          />
        </Field>
        <Field label="Organisation (optional)" name="organisation">
          <input
            name="organisation"
            id="organisation"
            maxLength={200}
            autoComplete="organization"
            className={field}
          />
        </Field>
        <Field label="Where do you write most?" name="place">
          <Select name="place" options={places} />
        </Field>
      </div>
      {(state === "error" || !waitlistOpen) && (
        <p role="alert" className="mt-6 text-[14px] text-[#b42318]">
          That didn't go through. Try again, or write to us at{" "}
          <a href={`mailto:${links.email}`} className="underline">
            {links.email}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending" || !waitlistOpen}
        className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-full bg-black text-[16px] text-white transition-[background-color] hover:bg-[#292524] active:scale-[0.98] disabled:opacity-60"
      >
        {state === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
      <p className="mt-6 text-center text-[14px] text-[#777169]">
        We only use your details to tell you when it's ready.{" "}
        <Link
          href="/privacy"
          className="text-black underline underline-offset-4"
        >
          Privacy
        </Link>
      </p>
    </form>
  );
}
