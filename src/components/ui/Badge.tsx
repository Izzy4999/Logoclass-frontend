import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        ink: "bg-primary/10 text-primary",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-warning",
        danger: "bg-destructive/10 text-destructive",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: ReactNode;
  /** A filled dot reads as "on", a hollow one as "off": state by shape as well as colour. */
  dot?: "filled" | "hollow";
  className?: string;
}

export const Badge = ({ tone, dot, children, className }: BadgeProps) => (
  <span className={cn(badgeVariants({ tone }), className)}>
    {dot && (
      <span
        aria-hidden="true"
        className={cn("h-1.5 w-1.5 rounded-full", dot === "filled" ? "bg-current" : "border border-current")}
      />
    )}
    {children}
  </span>
);
