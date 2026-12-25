"use client";

import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { ChainDot } from "@/components/chainmark";
import { BlockInspector } from "@/components/explorer/blockinspector";
import { BlockTable } from "@/components/explorer/blocktable";
import { ChainTabs } from "@/components/explorer/chaintabs";
import { TypographyH1 } from "@/components/typography";
import { Button } from "@repo/ui/components/button";
import { useEthereumBlocks, useSolanaBlocks } from "@/hooks/use-chain";
import { useNow } from "@/hooks/usenow";
import {
  BLOCK_POLL_MS,
  CHAIN_META,
  PREVIEW_ROW_LIMIT,
  type ChainId,
} from "@/lib/chain";
import { formatUtcTime } from "@/lib/format";

export function LandingPageHero() {
  const [chain, setChain] = useState<ChainId>("ethereum");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const ethBlocks = useEthereumBlocks();
  const solBlocks = useSolanaBlocks();
  const now = useNow();

  const feed = chain === "ethereum" ? ethBlocks : solBlocks;
  const meta = CHAIN_META[chain];

  const rows = useMemo(
    () => feed.rows.slice(0, PREVIEW_ROW_LIMIT),
    [feed.rows],
  );

  const selected = useMemo(
    () => rows.find((row) => row.id === selectedId) ?? rows[0] ?? null,
    [rows, selectedId],
  );

  const selectedIndex = selected
    ? rows.findIndex((row) => row.id === selected.id)
    : -1;

  return (
    <section>
      <div className="flex flex-col gap-7 pt-12 pb-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <TypographyH1 className="max-w-[720px]">
          Inspect recent blocks on Solana and Ethereum.
        </TypographyH1>

        <div className="flex flex-wrap items-center gap-3">
          <ChainTabs value={chain} onChange={setChain} className="shrink-0 cursor-pointer" />
          <Button
            className="h-10 gap-1.5 rounded-[2px] bg-primary px-3 text-[12.5px] font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
          >
            <Link href="/explorer" className="flex gap-1">
              Open explorer
              <IconArrowUpRight size={14} stroke={1.75} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid overflow-hidden border border-line-strong bg-background lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col border-line lg:border-r">
          <div className="flex h-10 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4">
            <div className="flex items-center gap-2 text-[14px] text-ink-muted">
              <ChainDot chain={chain} />
              Latest blocks
            </div>
            <span className="num text-[12px] text-dim">
              {feed.observedAt ? formatUtcTime(feed.observedAt) : "—"}
            </span>
          </div>

          <BlockTable
            chain={chain}
            rows={rows}
            selectedId={selected?.id ?? null}
            onSelect={(row) => setSelectedId(row.id)}
            isLoading={feed.isLoading}
            isError={feed.isError}
            onRetry={feed.refetch}
            now={now}
            skeletonRows={PREVIEW_ROW_LIMIT}
            rowCapacity={PREVIEW_ROW_LIMIT}
            className="flex-1"
          />

          <div className="flex h-10 shrink-0 items-center justify-between border-t border-line bg-surface px-4 num text-[12px] text-dim">
            <span>{rows.length} blocks loaded</span>
            <span>
              {meta.name} · every {BLOCK_POLL_MS / 1000} s
            </span>
          </div>
        </div>

        <BlockInspector
          chain={chain}
          block={selected}
          position={selectedIndex + 1}
          total={rows.length}
          observedAt={feed.observedAt}
          isLoading={feed.isLoading}
          now={now}
        />
      </div>
    </section>
  );
}
