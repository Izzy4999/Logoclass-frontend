import { KeyRound, Globe } from "lucide-react";

import { schoolAddressOf } from "@/lib/school-identity";

interface SchoolAddressCardProps {
  slug: string;
  code?: string;
}

/** Where pupils sign in: the school's own address, or the shared page with the school code. */
export const SchoolAddressCard = ({ slug, code }: SchoolAddressCardProps) => (
  <dl className="grid gap-3 sm:grid-cols-2">
    <div className="rounded-lg border border-border px-4 py-3">
      <dt className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
        <Globe className="h-4 w-4" aria-hidden="true" /> Sign-in address
      </dt>
      <dd className="mt-1 break-all font-mono text-sm text-foreground">
        {schoolAddressOf(slug)}
      </dd>
      <dd className="mt-1 text-xs text-muted-foreground">Fixed when the school was set up.</dd>
    </div>
    <div className="rounded-lg border border-border px-4 py-3">
      <dt className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
        <KeyRound className="h-4 w-4" aria-hidden="true" /> School code
      </dt>
      <dd className="mt-1 font-mono text-lg font-semibold tracking-[0.18em] text-foreground">{code ?? "Unavailable"}</dd>
      <dd className="mt-1 text-xs text-muted-foreground">Pupils type this on the shared sign-in page.</dd>
    </div>
  </dl>
);
