import {
  IconCurrencyEthereum,
  IconCurrencySolana,
} from "@tabler/icons-react";

import type { ChainId } from "@/lib/chain";
import { cn } from "@/lib/utils";

const MARK_SIZES = {
  sm: { box: "size-[22px]", glyph: 15 },
  md: { box: "size-7", glyph: 17 },
} as const;

export function ChainMark({
  chain,
  size = "sm",
  className,
}: {
  chain: ChainId;
  size?: keyof typeof MARK_SIZES;
  className?: string;
}) {
  const Glyph = chain === "ethereum" ? IconCurrencyEthereum : IconCurrencySolana;
  const { box, glyph } = MARK_SIZES[size];

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-[2px]",
        box,
        chain === "ethereum" ? "bg-eth-tint text-eth" : "bg-sol-tint text-sol",
        className,
      )}
      aria-hidden="true"
    >
      <Glyph size={glyph} stroke={1.6} />
    </span>
  );
}

export function ChainDot({
  chain,
  className,
}: {
  chain: ChainId;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "size-1.5 shrink-0 rounded-full",
        chain === "ethereum" ? "bg-eth" : "bg-sol",
        className,
      )}
      aria-hidden="true"
    />
  );
}
