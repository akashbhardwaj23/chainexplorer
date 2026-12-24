const integerFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const decimalFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatTime = (seconds: number) => {
  if (seconds < 60) {
    return `${Math.floor(seconds)} sec`;
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min`;
  } else if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600);
    return `${hours} hr`;
  } else {
    const days = Math.floor(seconds / 86400);
    return `${days} days`;
  }
};

const EMPTY = "—";


function trimTrailingZero(value: string) {
  return value.endsWith(".0") ? value.slice(0, -2) : value;
}

export function formatInteger(value?: number | null): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return EMPTY;
  }
  return integerFormatter.format(value);
}

export function formatDecimal(value?: number | null): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return EMPTY;
  }
  return decimalFormatter.format(value);
}

export function formatCompact(value?: number | null): string {
  return formatInteger(value);
}

/** Exactly `digits` decimals, used for gas and price deltas. */
export function formatFixed(value: number, digits: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** Rounds a difference to the precision it is displayed at. */
export function roundDelta(value: number, digits: number): number {
  return Number(value.toFixed(digits));
}

export function formatSignedDelta(value: number, digits = 2): string {
  const rounded = roundDelta(value, digits);
  if (rounded === 0) return "no change";
  const sign = rounded > 0 ? "+" : "−";
  const magnitude = Math.abs(rounded);
  if (digits === 0) return `${sign}${integerFormatter.format(magnitude)}`;
  return `${sign}${formatFixed(magnitude, digits)}`;
}

export function truncateHash(hash: string, leading = 10, trailing = 8): string {
  if (!hash) return EMPTY;
  if (hash.length <= leading + trailing + 1) return hash;
  return `${hash.slice(0, leading)}…${hash.slice(-trailing)}`;
}

export function formatAge(blockTime: number | null, now: number): string {
  if (!blockTime) return EMPTY;
  const seconds = Math.max(0, (now - blockTime) / 1000);
  if (seconds < 10) return `${trimTrailingZero(seconds.toFixed(1))} s`;
  if (seconds < 600) return `${Math.round(seconds)} s`;
  return `${Math.round(seconds / 60)} min`;
}

export function formatUtcTime(timestamp: number | null): string {
  if (!timestamp) return EMPTY;
  const date = new Date(timestamp);
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(
    date.getUTCSeconds(),
  )} UTC`;
}

export function formatUtcDate(timestamp: number | null): string {
  if (!timestamp) return EMPTY;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(timestamp));
}

export function formatHostStamp(timestamp: number | null): string {
  if (!timestamp) return EMPTY;
  const date = new Date(timestamp);
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(
    date.getUTCSeconds(),
  )}`;
}

export { EMPTY };
