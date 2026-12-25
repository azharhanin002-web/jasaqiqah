// Dates stored in Sanity are ISO timestamps. Display them in the business time zone.
const WIB = "Asia/Jakarta";

export function formatDateWib(value: string, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("id-ID", { ...options, timeZone: WIB });
}

export function formatTimeWib(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: WIB });
}
