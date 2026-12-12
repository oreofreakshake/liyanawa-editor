import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LogoMark } from "@/components/logo";
import { buttonDark, buttonLight } from "@/components/pill";
import {
  Card,
  Container,
  display,
  Faq,
  Hero,
  Section,
  SectionTitle,
  Shell,
} from "@/components/site";
import { CardIcon, Stage } from "@/components/visuals";
import { links } from "@/links";

export const metadata: Metadata = {
  title: "Enterprise and API | Liyanawa",
  description:
    "Liyanawa for teams, organisations and developers: a shared dictionary, a team style guide and an API for Dhivehi checking.",
  alternates: { canonical: "/teams" },
};

const terms: [string, string, boolean][] = [
  ["ދިވެހިރާއްޖެ", "AR", true],
  ["Ministry of Education", "MS", false],
  ["ހުޅުމާލެ", "IH", true],
  ["Velana International Airport", "AR", false],
];

const small = "h-[12rem]";

const request = `POST /v1/check
{
  "text": "ޝުކުރިއްޔ، meeting is at 10",
  "languages": ["dv", "en"]
}`;

const response = `{
  "matches": [
    {
      "offset": 0,
      "length": 8,
      "message": "Missing fili",
      "replacements": ["ޝުކުރިއްޔާ"]
    }
  ]
}`;

const teamFaqs: [string, string][] = [
  [
    "How many people do I need?",
    "Any number. Contact sales and we will set up Enterprise for your team, and you can add or remove people at any time.",
  ],
  [
    "Does the API check text on our servers or yours?",
    "The API checks text on our servers. Contact sales if you need Liyanawa to run on your own servers.",
  ],
  ["Can we pay by invoice?", "Yes. Enterprise is paid by invoice."],
];

export default function Teams() {
  return (
    <Shell>
      <Hero
        title={
          <>
            Liyanawa for teams
            <br />
            and developers
          </>
        }
        text="Give everyone in your organisation the same dictionary and style guide, so every letter, report and post reads the same. Or add Dhivehi checking to your own product with the API."
        actions={
          <>
            <Link href={links.contact} className={buttonDark}>
              Contact sales
            </Link>
            <Link href="/pricing" className={buttonLight}>
              See pricing
            </Link>
          </>
        }
      />
      <Container lines={false} className="px-1.5 pb-24 sm:px-8 md:pb-32">
        <div
          className="rise h-[24rem] overflow-hidden rounded-2xl md:h-[30rem]"
          style={{ "--d": "360ms" } as CSSProperties}
        >
          <Stage tone="storm">
            <div className="w-full max-w-[24rem] rounded-2xl bg-white p-5 shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_24px_60px_-12px_rgba(0,0,0,0.18)]">
              <div className="flex items-center gap-2.5 border-b border-black/5 pb-4">
                <LogoMark className="h-5 w-auto" />
                <p className="text-[15px] leading-[22px]">Team dictionary</p>
                <span className="ms-auto text-[13px] text-[#777169]">
                  128 words
                </span>
              </div>
              <ul className="pt-2">
                {terms.map(([term, who, thaana]) => (
                  <li
                    key={term}
                    className="flex items-center gap-3 py-2 text-[14px] leading-[21px]"
                  >
                    <span
                      dir={thaana ? "rtl" : undefined}
                      lang={thaana ? "dv" : undefined}
                      className={thaana ? "font-thaana text-[16px]" : ""}
                    >
                      {term}
                    </span>
                    <span className="ms-auto flex size-7 items-center justify-center rounded-full bg-[#f5f3f1] text-[11px] text-[#57534e]">
                      {who}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Stage>
        </div>
      </Container>

      <Section id="teams" className="border-t border-black/5 md:pt-24">
        <SectionTitle
          title="Write the same way across your team"
          text="Add a word or a rule once, and everyone on the team gets it in every app they use Liyanawa in."
          more="/pricing"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Card
            title="Shared dictionary"
            text="Names, places and terms your team uses are never marked as mistakes."
            visualClass={small}
            visual={
              <Stage>
                <CardIcon icon="shared" />
              </Stage>
            }
          />
          <Card
            title="Team style guide"
            text="Set how your team writes dates, titles and common words."
            visualClass={small}
            visual={
              <Stage>
                <CardIcon icon="style" />
              </Stage>
            }
          />
          <Card
            title="Admin and billing"
            text="Add and remove people, and pay for everyone on one bill."
            visualClass={small}
            visual={
              <Stage>
                <CardIcon icon="people" />
              </Stage>
            }
          />
          <Card
            title="Usage reports"
            text="See how many mistakes Liyanawa fixed for your team each month."
            visualClass={small}
            visual={
              <Stage>
                <CardIcon icon="reports" />
              </Stage>
            }
          />
        </div>
      </Section>

      <Section id="api">
        <SectionTitle
          title="Add Dhivehi checking to your product"
          text="Send text to the Liyanawa API and get back each mistake with its fixes. It checks Dhivehi and English, in the same text."
          more="/pricing"
        />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-[#1c1917] text-[13px] leading-[20px] text-[#e7e5e4]">
            <p className="border-b border-white/10 px-5 py-3 text-[#a8a29e]">
              Request
            </p>
            <pre className="overflow-x-auto px-5 py-4 font-mono">{request}</pre>
            <p className="border-y border-white/10 px-5 py-3 text-[#a8a29e]">
              Response
            </p>
            <pre className="overflow-x-auto px-5 py-4 font-mono">
              {response}
            </pre>
          </div>
          <div className="grid gap-3">
            {[
              [
                "One request, both languages",
                "Dhivehi and English in the same text are checked together, so English words are never marked as Dhivehi mistakes.",
              ],
              [
                "Fixes, not just errors",
                "Every mistake comes with a message and the words to replace it with, ready to show in your product.",
              ],
              [
                "Pay for what you check",
                "Pricing is based on how much text you check each month. Contact sales for a quote.",
              ],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-[#f5f3f1] p-5">
                <h3 className="text-[17px] leading-[25px] tracking-[0.01em]">
                  {title}
                </h3>
                <p className="pt-1 text-[15px] leading-[22px] tracking-[0.01em] text-[#777169] text-pretty">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Faq items={teamFaqs} className="" />

      <Section className="pb-32 md:pb-40">
        <div className="px-2 text-center sm:px-5">
          <h2
            className={`text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] ${display}`}
          >
            Bring Liyanawa to your team
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[15px] leading-[22px] text-[#777169]">
            Tell us about your team or product and we will help you get started.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Link href={links.contact} className={buttonDark}>
              Contact sales
            </Link>
            <Link href="/pricing" className={buttonLight}>
              See pricing
            </Link>
          </div>
        </div>
      </Section>
    </Shell>
  );
}
