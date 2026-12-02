import { Award } from "lucide-react";
import { Link } from "react-router-dom";

import { ACADEMY_ROUTE } from "@/lib/academy";
import { CARD } from "@/lib/form-styles";
import { cn, formatDate } from "@/lib/utils";

interface CertificateCardProps {
  code: string;
  title: string;
  issuedAt: string;
}

export const CertificateCard = ({ code, title, issuedAt }: CertificateCardProps) => (
  <article className={cn(CARD, "flex items-start gap-3 p-4")}>
    <Award className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
    <div className="min-w-0">
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-muted-foreground">Issued {formatDate(issuedAt)}</p>
      <p className="mt-1 break-all font-mono text-xs">{code}</p>
      <Link to={`${ACADEMY_ROUTE.VERIFY}?code=${encodeURIComponent(code)}`} className="text-xs text-primary hover:underline">
        Verification page
      </Link>
    </div>
  </article>
);
