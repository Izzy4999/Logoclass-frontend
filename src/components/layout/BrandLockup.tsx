import { LogoMark } from "@/components/Logo";
import { cn } from "@/lib/utils";

interface BrandLockupProps {
  showName?: boolean;
  className?: string;
}

/** Logo mark set in a foil-ringed tile, with the serif wordmark for the ink shell. */
export const BrandLockup = ({ showName = true, className }: BrandLockupProps) => (
  <div className={cn("flex items-center gap-3", className)}>
    <span className="rounded-[11px] shadow-[0_0_0_1px_hsl(var(--foil)),0_6px_14px_-6px_rgb(0_0_0/0.6)]">
      <LogoMark size={36} />
    </span>
    {showName && <span className="font-display text-[21px] font-semibold tracking-[-0.01em] text-white">LogosClass</span>}
  </div>
);
