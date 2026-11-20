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

