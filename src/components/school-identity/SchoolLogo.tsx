import { useState } from "react";

import { schoolLogoSrc } from "@/lib/school-identity";
import { cn } from "@/lib/utils";

interface SchoolLogoProps {
  name: string;
  logoUrl: string | null;
  /** Size classes; defaults to 44px. */
  className?: string;
}

const LOGO_PIXELS = 44;

const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

/** The school's logo from the API, or its initials when it has none or the image fails. */
export const SchoolLogo = ({ name, logoUrl, className = "h-11 w-11" }: SchoolLogoProps) => {
  const [failed, setFailed] = useState(false);
  const src = schoolLogoSrc(logoUrl);

  return src && !failed ? (
    <img
      src={src}
      alt=""
      width={LOGO_PIXELS}
      height={LOGO_PIXELS}
      onError={() => setFailed(true)}
      className={cn("rounded-[11px] bg-paper object-contain p-1 shadow-[0_0_0_1px_hsl(var(--foil))]", className)}
    />
  ) : (
    <span
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-[11px] bg-primary font-display text-[15px] font-semibold text-primary-foreground shadow-[0_0_0_1px_hsl(var(--foil))]",
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
};
