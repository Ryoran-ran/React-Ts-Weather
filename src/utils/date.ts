// src/utils/date.ts

export function formatDateTime_hour(dateTime: string): string {
  const date = new Date(dateTime);

  return new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function formatDateTime_day(dateTime: string): string {
  const date = new Date(dateTime);

  return new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(date);
}