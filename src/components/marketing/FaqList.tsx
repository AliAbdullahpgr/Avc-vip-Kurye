import { ChevronRight } from "lucide-react";

import type { FaqItem } from "@/lib/site";

type FaqListProps = {
  faqs: FaqItem[];
};

export function FaqList({ faqs }: FaqListProps) {
  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details className="rounded-3xl border border-border bg-card p-0" key={faq.question}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground marker:hidden">
            <span>{faq.question}</span>
            <ChevronRight className="h-4 w-4 flex-none text-muted-foreground" />
          </summary>
          <div className="px-5 pb-5 text-sm leading-7 text-muted-foreground">{faq.answer}</div>
        </details>
      ))}
    </div>
  );
}
