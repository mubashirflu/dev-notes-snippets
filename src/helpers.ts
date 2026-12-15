export function formatEur(cents: number, locale = "de-DE"): string {
  const safe = Number.isFinite(cents) ? cents : 0;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
  }).format(safe / 100);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
