import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface AttentionGroupProps {
  title: string;
  count: number;
  children: ReactNode;
}

/** One section of the needs-attention register: a foil seal with the count, then its rows. */
export const AttentionGroup = ({ title, count, children }: AttentionGroupProps) => (
  <section className="border-t border-border py-4 first:border-t-0 first:pt-1">
    <h3 className="mb-1 flex items-center gap-2.5 text-sm font-semibold">
      <span
        aria-label={`${count} waiting`}
        className={cn(
          "inline-grid h-[26px] min-w-[26px] place-items-center rounded-full px-1.5 font-display text-[13px] font-semibold",
          count ? "bg-foil text-paper-ink" : "bg-muted text-muted-foreground",
        )}
      >
        {count}
      </span>
      {title}
    </h3>
    {count ? <ul className="divide-y divide-dashed divide-border">{children}</ul> : <p className="py-1 text-sm text-muted-foreground">Nothing here.</p>}
  </section>
);
