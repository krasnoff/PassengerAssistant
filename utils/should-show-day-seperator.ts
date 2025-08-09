import { sameDay } from "./same-day";

export function shouldShowDaySeparator(curr: number, prev?: number) {
  if (!prev) return true;
  return !sameDay(curr, prev);
}