'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlusIcon } from "lucide-react";

export function Faq01({ faqs = [] }) {
  if (!faqs.length) return null;

  return (
    <Accordion className="journal-faq" data-faq-accordion="true">
      {faqs.map(({ question, answer }, index) => (
        <AccordionItem key={question} value={`faq-${index + 1}`} className="journal-faq-item">
          <AccordionTrigger className="journal-faq-trigger **:data-[slot=accordion-trigger-icon]:hidden">
            <span className="journal-faq-question">
              <span className="journal-faq-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{question}</span>
            </span>
            <PlusIcon className="journal-faq-icon" aria-hidden="true" focusable="false" />
          </AccordionTrigger>
          <AccordionContent className="journal-faq-answer">
            <p>{answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
