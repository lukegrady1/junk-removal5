"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/cn";

const faqs = [
  {
    question: "How does your flat pricing work?",
    answer:
      "Quoted on truck volume; price locks on-site; no weight/labor surcharges.",
  },
  {
    question: "What is your current availability?",
    answer: "Same-day or next-day; Mon–Sat, 6am–7pm.",
  },
  {
    question: "Are there items you cannot take?",
    answer:
      "No hazardous waste (wet paint, chemicals, asbestos, medical waste); everything else yes.",
  },
  {
    question: "Where does my junk go?",
    answer:
      "Sorted: donations to local NH charities, certified recycling, landfill only for true waste.",
  },
  {
    question: "Do I need to be present?",
    answer:
      "Preferred for initial walkthrough; exterior/remote cleanouts available with digital billing.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
  isLast,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  return (
    <div className={cn("border-near-black", !isLast && "border-b-2")}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 px-8 py-6 text-left hover:bg-sand/50 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className="font-headline text-lg md:text-xl font-extrabold tracking-tight text-near-black">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={cn(
            "text-forest flex-shrink-0 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
          strokeWidth={2.5}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-64" : "max-h-0"
        )}
      >
        <p className="font-body text-base text-on-surface-variant leading-relaxed px-8 pb-6">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <Section className="bg-surface">
      <Container>
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-12">
            <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-4">
              FAQ
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black leading-tight">
              Frequently handled.
            </h2>
          </div>
        </FadeIn>

        {/* Accordion */}
        <FadeIn delay={0.1} direction="up">
          <div className="border-2 border-near-black">
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
                isLast={i === faqs.length - 1}
              />
            ))}
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
