const MINOR_PER_MAJOR = 100;
const DEFAULT_CURRENCY = "NGN";

/** The one money formatter: integer minor units (kobo) to a currency string, e.g. 1500050 → ₦15,000.50. */
export const formatMinor = (amountMinor: number | null | undefined, currency: string = DEFAULT_CURRENCY): string =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency, minimumFractionDigits: 2 }).format(
    (amountMinor ?? 0) / MINOR_PER_MAJOR,
  );

/** A typed major amount such as "15000.50" to exact integer minor units; null when it is not a valid amount. */
export const majorToMinor = (major: string): number | null => {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(major.trim());
  if (!match) return null;
  return Number(match[1]) * MINOR_PER_MAJOR + Number((match[2] ?? "").padEnd(2, "0"));
};

/** Major units from the fee list (naira, at most two decimals) to minor units. */
export const feeAmountToMinor = (amount: number): number => Math.round(amount * MINOR_PER_MAJOR);

/** Minor units as the plain decimal a form field holds, e.g. 1500050 → "15000.50". */
export const minorToMajorInput = (amountMinor: number): string => (amountMinor / MINOR_PER_MAJOR).toFixed(2);
