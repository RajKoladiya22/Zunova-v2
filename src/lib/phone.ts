export function normalizePhone(value: string): string {
  const cleaned = value.replace(/[^\d+]/g, "");
  const indian = cleaned.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (indian) return `+91${indian[1]}`;
  if (/^\+(?!91)[1-9]\d{7,14}$/.test(cleaned)) return cleaned;
  return "";
}

export function isEmail(value: string): boolean {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
