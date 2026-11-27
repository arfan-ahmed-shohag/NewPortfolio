"use client";

import { useState } from "react";
import { faqs } from "@/data/site";
import FaqItem from "./FaqItem";

const half = Math.ceil(faqs.length / 2);
const columns = [faqs.slice(0, half), faqs.slice(half)];

/** Two-column accordion: everything starts closed and only one answer is open at a time. */
export default function FaqAccordion() {
  const [openNumber, setOpenNumber] = useState<number | null>(null);

  return (
    <div className="grid w-full items-start gap-4 lg:grid-cols-2">
      {columns.map((column, c) => (
        <div key={c} className="flex flex-col gap-4">
          {column.map((faq, i) => {
            const number = c * half + i + 1;
            return (
              <FaqItem
                key={faq.question}
                id={`faq-${number}`}
                number={number}
                question={faq.question}
                answer={faq.answer}
                open={openNumber === number}
                onToggle={() => setOpenNumber((n) => (n === number ? null : number))}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
