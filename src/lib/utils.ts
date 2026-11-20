import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, fmt = "MMM d, yyyy") {
  return format(new Date(date), fmt);
}

export function formatDateTime(date: string | Date) {
  return format(new Date(date), "MMM d, yyyy h:mm a");
}

export function formatRelative(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

/** Amount is in kobo — divides by 100 and formats */
export function formatMoney(amountKobo: number, currency = "NGN") {
  const amount = amountKobo / 100;
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

export function truncate(str: string, maxLength = 80) {
  return str.length > maxLength ? str.slice(0, maxLength) + "…" : str;
}

const MORNING_END_HOUR = 12;
const AFTERNOON_END_HOUR = 17;

export function greetingFor(date: Date): string {
  const hour = date.getHours();
  if (hour < MORNING_END_HOUR) return "Good morning";
  if (hour < AFTERNOON_END_HOUR) return "Good afternoon";
  return "Good evening";
}

const countFormatter = new Intl.NumberFormat("en-NG");

export function formatCount(value: number): string {
  return countFormatter.format(value);
}

const nairaFormatter = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 });

/** Payments and fees come from the API in whole naira (not kobo). */
export function formatNaira(amount: number): string {
  return nairaFormatter.format(amount);
}
