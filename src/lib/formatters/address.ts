import type { PremisesAddress } from "@/types/pharmacy";

/**
 * Formats a licensed premises address cleanly while preserving official values.
 */
export function formatPremisesAddress(
  address: PremisesAddress | null | undefined
): string[] {
  if (!address) return [];

  const lines: string[] = [];
  if (address.line1) lines.push(address.line1);
  if (address.line2) lines.push(address.line2);
  if (address.area) lines.push(address.area);
  if (address.landmark) lines.push(address.landmark);

  const cityLineParts = [
    address.city,
    address.district && address.district !== address.city
      ? address.district
      : null,
  ].filter(Boolean);

  const statePin = [address.state, address.pincode].filter(Boolean).join(" - ");
  const finalLine = [cityLineParts.join(", "), statePin]
    .filter(Boolean)
    .join(", ");

  if (finalLine) lines.push(finalLine);
  return lines;
}

