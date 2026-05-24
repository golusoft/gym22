"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Minus } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { FAQS } from "@/lib/data";

export function Faq() {
  return (
    <Section id="faq" className="bg-ink-900/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="Frequently Asked"
          title={
            <>
              Everything you{" "}
              <span className="text-gradient-blood">need to know</span>.
            </>
          }
          description="Still curious? Drop us a WhatsApp - we usually reply in under 5 minutes."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion.Root
            type="single"
            collapsible
            className="flex flex-col gap-3"
            defaultValue="0"
          >
            {FAQS.map((f, i) => (
              <Accordion.Item
                key={i}
                value={String(i)}
                className="glass-card overflow-hidden"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 p-6 text-left text-base font-semibold text-white transition hover:bg-white/[0.03]">
                    <span>{f.q}</span>
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-blood-400 transition group-data-[state=open]:rotate-180">
                      <Plus className="h-4 w-4 group-data-[state=open]:hidden" />
                      <Minus className="h-4 w-4 hidden group-data-[state=open]:block" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-white/70 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="px-6 pb-6">{f.a}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </Section>
  );
}
