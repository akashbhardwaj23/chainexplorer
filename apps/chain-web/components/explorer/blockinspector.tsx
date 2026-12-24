"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useState } from "react";

import { ChainMark } from "@/components/chainmark";
import { TypographyLabel } from "@/components/typography";
import { Button } from "@repo/ui/components/button";
import { Skeleton } from "@repo/ui/components/skeleton"
import { CHAIN_META, type BlockRow, type ChainId } from "@/lib/chain";
import {
  EMPTY,
  formatAge,
  formatInteger,
  formatUtcDate,
  formatUtcTime,
  truncateHash,
} from "@/lib/format";
import { cn } from "@/lib/utils";

function CopyHashButton({ hash }: { hash: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={copy}
      className="mt-2 h-[32px] gap-1.5 rounded-[2px] border-line-strong bg-background px-2 text-[12px] font-normal text-ink-muted hover:border-ink hover:bg-background hover:text-ink"
    >
      {copied ? (
        <IconCheck size={15} stroke={2} aria-hidden="true" />
      ) : (
        <IconCopy size={15} stroke={1.75} aria-hidden="true" />
      )}
      {copied ? "Copied" : "Copy hash"}
    </Button>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-h-11 flex-1 items-center justify-between gap-3 border-t border-line">
      <span className="text-[14px] text-ink-muted">{label}</span>
      <span className="num text-[12.5px] text-ink">{value}</span>
    </div>
  );
}

interface BlockInspectorProps {
  chain: ChainId;
  block: BlockRow | null;
  position: number;
  total: number;
  observedAt: number | null;
  isLoading: boolean;
  now: number;
  className?: string;
}

export function BlockInspector({
  chain,
  block,
  position,
  total,
  observedAt,
  isLoading,
  now,
  className,
}: BlockInspectorProps) {
  const meta = CHAIN_META[chain];
  const usesBlockNumber = chain === "ethereum";

  return (
    <aside
      aria-label="Selected block details"
      className={cn(
        "flex min-w-0 flex-col border border-line-strong bg-surface p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ChainMark chain={chain} size="md" />
          <div className="flex flex-col gap-0.5">
            <span className="text-[15px] font-medium tracking-[-0.01em]">
              {meta.name}
            </span>
            <span className="num text-[12px] leading-none text-dim">
              {meta.apiPath}
            </span>
          </div>
        </div>
        <TypographyLabel className="leading-10">Block details</TypographyLabel>
      </div>

      {isLoading && !block ? (
        <div className="flex flex-1 flex-col gap-3 pt-4">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ) : !block ? (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-[14px] text-dim">No block selected</p>
        </div>
      ) : (
        <>
          <p className="num mt-2.5 text-[clamp(26px,2.4vw,34px)] font-medium leading-none tracking-[-0.03em] text-ink">
            {usesBlockNumber
              ? formatInteger(block.identifier)
              : truncateHash(block.hash, 12, 9)}
          </p>
          <span className="mt-[7px] text-[14px] leading-none text-dim">
            {usesBlockNumber ? meta.identifierLabel : "Blockhash"}
          </span>

          <div className="mt-2.5 border-t border-line pt-3">
            <p className="num break-all text-[11px] leading-[1.6] text-ink-muted">
              {block.hash}
            </p>
            <CopyHashButton hash={block.hash} />
          </div>

          <div className="mt-4 flex flex-1 flex-col">
            <FieldRow label="Transactions" value={formatInteger(block.transactions)} />
            <FieldRow label="Block time" value={formatUtcTime(block.blockTime)} />
            <FieldRow label="Age" value={formatAge(block.blockTime, now)} />
            <FieldRow
              label="Position"
              value={`${position} of ${total}`}
            />
          </div>

          <div className="mt-3 flex flex-col gap-1.5 border-t border-line pt-3 num text-[12px] leading-[1.5] text-dim">
            <div className="flex items-center justify-between gap-3">
              <span>Observed at</span>
              <span>{observedAt ? formatUtcTime(observedAt) : EMPTY}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span>Observation date</span>
              <span>{observedAt ? formatUtcDate(observedAt) : EMPTY}</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
