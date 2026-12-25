"use client";

import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { BlockInspector } from "@/components/explorer/blockinspector";
import { BlockTable } from "@/components/explorer/blocktable";
import { ChainTabs } from "@/components/explorer/chaintabs";
import {
  MetricRegister,
  type RegisterMetric,
} from "@/components/explorer/metricregister";
import { TypographyH2 } from "@/components/typography";
import { Button } from "@repo/ui/components/button";
import {
  useEthereumBlocks,
  useEthereumMetrics,
  useSolanaBlocks,
  useSolanaMetrics,
} from "@/hooks/use-chain";
import { useNow } from "@/hooks/usenow";
import { usePrevious } from "@/hooks/useprevious";
import {
  BLOCK_POLL_MS,
  CHAIN_META,
  EXPLORER_ROW_LIMIT,
  type ChainId,
} from "@/lib/chain";
import {
  EMPTY,
  formatDecimal,
  formatInteger,
  formatUtcTime,
} from "@/lib/format";

function difference(current?: number, previous?: number): number | null {
  if (current === undefined || previous === undefined) return null;
  return current - previous;
}

export function ExplorerChainView() {
  const [chain, setChain] = useState<ChainId>("ethereum");
  const [paused, setPaused] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const ethBlocks = useEthereumBlocks(paused);
  const solBlocks = useSolanaBlocks(paused);
  const ethMetrics = useEthereumMetrics(paused);
  const solMetrics = useSolanaMetrics(paused);

  const now = useNow();
  const previousEthMetrics = usePrevious(ethMetrics.metrics);
  const previousSolMetrics = usePrevious(solMetrics.metrics);

  const feed = chain === "ethereum" ? ethBlocks : solBlocks;
  const meta = CHAIN_META[chain];

  const rows = useMemo(
    () => feed.rows.slice(0, EXPLORER_ROW_LIMIT),
    [feed.rows],
  );

  const selected = useMemo(
    () => rows.find((row) => row.id === selectedId) ?? rows[0] ?? null,
    [rows, selectedId],
  );

  const selectedIndex = selected
    ? rows.findIndex((row) => row.id === selected.id)
    : -1;

  const observedCandidates = [
    ethBlocks.observedAt,
    solBlocks.observedAt,
    ethMetrics.observedAt,
    solMetrics.observedAt,
  ].filter((value): value is number => Boolean(value));

  const observedAt = observedCandidates.length
    ? Math.max(...observedCandidates)
    : null;

  const metrics: RegisterMetric[] = [
    {
      id: "eth-price",
      chain: "ethereum",
      label: "Ethereum USD price",
      value: ethMetrics.metrics ? formatDecimal(ethMetrics.metrics.priceUsd) : EMPTY,
      unit: "USD",
      delta: difference(ethMetrics.metrics?.priceUsd, previousEthMetrics?.priceUsd),
      deltaDigits: 2,
      isLoading: ethMetrics.isLoading,
    },
    {
      id: "eth-gas",
      chain: "ethereum",
      label: "Ethereum gas price",
      value: ethMetrics.metrics ? formatDecimal(ethMetrics.metrics.gasGwei) : EMPTY,
      unit: "Gwei",
      delta: difference(ethMetrics.metrics?.gasGwei, previousEthMetrics?.gasGwei),
      deltaDigits: 2,
      isLoading: ethMetrics.isLoading,
    },
    {
      id: "sol-circulating",
      chain: "solana",
      label: "Solana circulating supply",
      value: solMetrics.metrics
        ? formatInteger(solMetrics.metrics.circulatingSol)
        : EMPTY,
      unit: "SOL",
      delta: difference(
        solMetrics.metrics?.circulatingSol,
        previousSolMetrics?.circulatingSol,
      ),
      deltaDigits: 0,
      isLoading: solMetrics.isLoading,
    },
    {
      id: "sol-non-circulating",
      chain: "solana",
      label: "Solana non-circulating supply",
      value: solMetrics.metrics
        ? formatInteger(solMetrics.metrics.nonCirculatingSol)
        : EMPTY,
      unit: "SOL",
      delta: difference(
        solMetrics.metrics?.nonCirculatingSol,
        previousSolMetrics?.nonCirculatingSol,
      ),
      deltaDigits: 0,
      isLoading: solMetrics.isLoading,
    },
  ];

  return (
    <section className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <TypographyH2>Explorer</TypographyH2>
          <span className="num text-[12px] text-dim">
            {observedAt ? `Observed ${formatUtcTime(observedAt)}` : "Awaiting data"}
            {paused ? " · paused" : ""}
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setPaused((value) => !value)}
          className="h-10 gap-1.5 rounded-[2px] border-line-strong bg-background px-2.5 text-[12px] font-medium text-ink hover:border-ink hover:bg-background"
        >
          {paused ? (
            <IconPlayerPlay size={14} stroke={1.75} aria-hidden="true" />
          ) : (
            <IconPlayerPause size={14} stroke={1.75} aria-hidden="true" />
          )}
          {paused ? "Resume updates" : "Pause updates"}
        </Button>
      </div>

      <MetricRegister metrics={metrics} className="mt-4" />

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_444px]">
        <div className="flex min-w-0 flex-col border border-line-strong bg-background lg:h-[552px]">
          <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line px-4">
            <ChainTabs value={chain} onChange={setChain} />
            <span className="text-[14px] text-dim">Latest blocks</span>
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
            skeletonRows={EXPLORER_ROW_LIMIT}
            rowCapacity={EXPLORER_ROW_LIMIT}
            className="flex-1"
          />

          <div className="flex h-10 shrink-0 items-center justify-between border-t border-line bg-surface px-4 num text-[12px] text-dim">
            <span>
              {rows.length} blocks loaded · {meta.name}
            </span>
            <span>Blocks poll every {BLOCK_POLL_MS / 1000} s</span>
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
          className="lg:h-[552px]"
        />
      </div>
    </section>
  );
}
