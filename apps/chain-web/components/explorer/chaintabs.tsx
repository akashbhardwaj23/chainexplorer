"use client";

import { ChainDot } from "@/components/chainmark";
import { Tabs, TabsList, TabsTrigger } from "@repo/ui/components/tabs";
import { CHAIN_META, type ChainId } from "@/lib/chain";
import { cn } from "@/lib/utils";

const ORDER: ChainId[] = ["solana", "ethereum"];

export function ChainTabs({
  value,
  onChange,
  className,
}: {
  value: ChainId;
  onChange: (chain: ChainId) => void;
  className?: string;
}) {
  return (
    <Tabs
      value={value}
      onValueChange={(next) => onChange(next as ChainId)}
      className={cn("gap-0", className)}
    >
      <TabsList className="h-10! gap-0.5 rounded-[2px] border border-line bg-surface p-[3px] text-ink-muted">
        {ORDER.map((chain) => (
          <TabsTrigger
            key={chain}
            value={chain}
            className="h-[32px]! flex-none gap-1.5 rounded-[1px] px-2.5 text-[12.5px] font-medium text-ink-muted transition-colors cursor-pointer data-active:bg-background data-active:text-ink data-active:shadow-[0_0_0_1px_var(--line-strong)] dark:data-active:bg-background dark:data-active:text-ink"
          >
            <ChainDot chain={chain} />
            {CHAIN_META[chain].name}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
