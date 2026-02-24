export function parsePrice(value: string): number {
  const normalized = value.replace(/[^0-9.]/g, '');
  return Number(normalized);
}
