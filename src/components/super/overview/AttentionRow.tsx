import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { schoolRoute } from "@/lib/platform";

interface AttentionRowProps {
  tenantId: string;
  name: string;
  badge?: ReactNode;
  detail: string;
  actions: ReactNode;
}

export const AttentionRow = ({ tenantId, name, badge, detail, actions }: AttentionRowProps) => (
  <li className="grid gap-2 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-3">
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <Link to={schoolRoute(tenantId)} className="font-medium text-foreground hover:underline">
          {name}
        </Link>
        {badge}
      </div>
      <p className="text-[13px] text-muted-foreground">{detail}</p>
    </div>
    <div className="flex flex-wrap gap-1.5">{actions}</div>
  </li>
);
