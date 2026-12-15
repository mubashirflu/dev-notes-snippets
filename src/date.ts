export function formatIsoDate(isoDate?: string | null): string {
  if (!isoDate) return "";
  return isoDate.trim().slice(0, 10);
}
