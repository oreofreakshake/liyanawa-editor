import type { Metadata } from "next";
import { Fragment } from "react";
import { Check, Pricing } from "@/components/pricing";
import { Faq, heading, Section, Shell } from "@/components/site";
import { comparison, faqs } from "@/content";

export const metadata: Metadata = {
  title: "Pricing | Liyanawa",
  alternates: { canonical: "/pricing" },
};

const columns = ["Free", "Pro", "Enterprise"];

export default function PricingPage() {
  return (
    <Shell>
      <Pricing />

      <Section id="compare">
        <h2 className={`${heading} px-2 pb-10 sm:px-5`}>Compare plans</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] table-fixed border-collapse text-[15px] leading-[22px] tracking-[0.01em]">
            <thead>
              <tr className="border-b border-black/5">
                <th className="w-[36%] px-2 py-4 sm:px-5">
                  <span className="sr-only">Feature</span>
                </th>
                {columns.map((name) => (
                  <th
                    key={name}
                    scope="col"
                    className="px-3 py-4 text-end text-[17px] leading-[25px] font-normal"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map(({ group, rows }) => (
                <Fragment key={group}>
                  <tr>
                    <th
                      colSpan={columns.length + 1}
                      scope="colgroup"
                      className="bg-[#f5f3f1] px-2 py-2.5 text-start text-[13px] leading-[18px] font-medium text-[#777169] sm:px-5"
                    >
                      {group}
                    </th>
                  </tr>
                  {rows.map(([label, values]) => (
                    <tr
                      key={label}
                      className="border-b border-dashed border-black/10"
                    >
                      <th
                        scope="row"
                        className="px-2 py-4 text-start font-normal sm:px-5"
                      >
                        {label}
                      </th>
                      {values.map((on, i) => (
                        <td key={columns[i]} className="px-3 py-4">
                          <span className="flex justify-end">
                            {on ? (
                              <Check />
                            ) : (
                              <span className="text-[#a8a29e]">
                                <span aria-hidden="true">–</span>
                                <span className="sr-only">Not included</span>
                              </span>
                            )}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Faq items={faqs} />
    </Shell>
  );
}
