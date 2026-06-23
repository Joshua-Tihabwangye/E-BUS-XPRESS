export function formatUGX(amountInMinor: number): string {
  const major = Math.round(amountInMinor / 100);
  return `UGX ${major.toLocaleString("en-UG")}`;
}

export function toMinorUnits(major: number): number {
  return Math.round(major * 100);
}

export function fromMinorUnits(minor: number): number {
  return Math.round(minor / 100);
}
