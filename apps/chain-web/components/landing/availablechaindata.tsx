"use client";

import { ChainMark } from "../chainmark";
import { TypographyH2, TypographyLabel } from "../typography";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table"
import {
  useEthereumBlocks,
  useEthereumMetrics,
  useSolanaBlocks,
  useSolanaMetrics,
} from "@/hooks/use-chain";
import {
  BACKEND_HOST,
  BLOCK_POLL_MS,
  CHAIN_META,
  METRIC_POLL_MS,
  type ChainId,
} from "@/lib/chain";
import {
  EMPTY,
  formatDecimal,
  formatInteger,
  formatUtcTime,
  truncateHash,
} from "@/lib/format";

interface DataField {
  label: string;
  value: string;
  unit?: string;
}

function DataGroup({
  chain,
  fields,
}: {
  chain: ChainId;
  fields: DataField[];
}) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2.5 border-b border-line pb-2.5">
        <ChainMark chain={chain} />
        <span className="text-[15px] font-medium tracking-[-0.005em]">
          {CHAIN_META[chain].name}
        </span>
        <TypographyLabel className="ml-auto">
          {fields.length} fields
        </TypographyLabel>
      </div>

      <dl>
        {fields.map((field) => (
          <div
            key={field.label}
            className="flex items-baseline justify-between gap-6 border-b border-line py-2.5"
          >
            <dt className="text-[15px] text-ink-muted">{field.label}</dt>
            <dd className="num text-right text-[15px] text-ink">
              {field.value}
              {field.unit ? (
                <span className="ml-1.5 text-dim">{field.unit}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const ENDPOINTS = [
  { method: "GET", path: "/getEthBlocks", returns: "Ethereum blocks" },
  { method: "GET", path: "/getEthValue/ETH", returns: "ETH price, gas price" },
  { method: "GET", path: "/getSolBlocks", returns: "Solana blocks" },
  { method: "GET", path: "/getSolValue", returns: "SOL supply" },
];

export function AvailableChainData() {
  const ethBlocks = useEthereumBlocks();
  const solBlocks = useSolanaBlocks();
  const ethMetrics = useEthereumMetrics();
  const solMetrics = useSolanaMetrics();

  const latestEth = ethBlocks.rows[0];
  const latestSol = solBlocks.rows[0];

  const observations = [
    ethBlocks.observedAt,
    solBlocks.observedAt,
    ethMetrics.observedAt,
    solMetrics.observedAt,
  ].filter((value): value is number => Boolean(value));

  const lastObservation = observations.length ? Math.max(...observations) : null;

  const ethereumFields: DataField[] = [
    {
      label: "USD price",
      value: ethMetrics.metrics ? formatDecimal(ethMetrics.metrics.priceUsd) : EMPTY,
      unit: "USD",
    },
    {
      label: "Gas price",
      value: ethMetrics.metrics ? formatDecimal(ethMetrics.metrics.gasGwei) : EMPTY,
      unit: "Gwei",
    },
    { label: "Block number", value: latestEth ? formatInteger(latestEth.identifier) : EMPTY },
    { label: "Block hash", value: latestEth ? truncateHash(latestEth.hash, 10, 8) : EMPTY },
    {
      label: "Transactions, latest block",
      value: latestEth ? formatInteger(latestEth.transactions) : EMPTY,
    },
    { label: "Block time", value: formatUtcTime(latestEth?.blockTime ?? null), unit: "UTC" },
  ];

  const solanaFields: DataField[] = [
    {
      label: "Circulating supply",
      value: solMetrics.metrics
        ? formatInteger(solMetrics.metrics.circulatingSol)
        : EMPTY,
      unit: "SOL",
    },
    {
      label: "Non-circulating supply",
      value: solMetrics.metrics
        ? formatInteger(solMetrics.metrics.nonCirculatingSol)
        : EMPTY,
      unit: "SOL",
    },
    { label: "Parent slot", value: latestSol ? formatInteger(latestSol.identifier) : EMPTY },
    { label: "Blockhash", value: latestSol ? truncateHash(latestSol.hash, 10, 8) : EMPTY },
    {
      label: "Transactions, latest block",
      value: latestSol ? formatInteger(latestSol.transactions) : EMPTY,
    },
    { label: "Block time", value: formatUtcTime(latestSol?.blockTime ?? null), unit: "UTC" },
  ];

  return (
    <section aria-labelledby="available-data" className="pt-14">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-ink pb-3">
        <TypographyH2 id="available-data">Available data</TypographyH2>
        <span className="num text-[12px] text-dim">
          {lastObservation
            ? `Last observation ${formatUtcTime(lastObservation)}`
            : "Awaiting first observation"}
        </span>
      </div>

      <div className="mt-7 grid gap-x-16 gap-y-10 md:grid-cols-2">
        <DataGroup chain="ethereum" fields={ethereumFields} />
        <DataGroup chain="solana" fields={solanaFields} />
      </div>

      <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Table>
          <TableHeader>
            <TableRow className="border-line hover:bg-transparent">
              <TableHead className="h-auto w-[64px] px-0 pb-2.5 text-[14px] font-normal text-dim">
                Method
              </TableHead>
              <TableHead className="h-auto px-0 pb-2.5 text-[14px] font-normal text-dim">
                Path
              </TableHead>
              <TableHead className="h-auto px-0 pb-2.5 text-[14px] font-normal text-dim">
                Returns
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ENDPOINTS.map((endpoint) => (
              <TableRow key={endpoint.path} className="border-line hover:bg-transparent">
                <TableCell className="num px-0 py-2.5 text-[12px] text-ink-muted">
                  {endpoint.method}
                </TableCell>
                <TableCell className="num px-0 py-2.5 text-[14px] text-ink">
                  {endpoint.path}
                </TableCell>
                <TableCell className="px-0 py-2.5 text-[14px] text-ink-muted">
                  {endpoint.returns}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="min-w-0">
          <TypographyLabel className="block text-[14px] border-b border-line pb-2.5">
            Polling
          </TypographyLabel>
          <dl className="num text-[14px]">
            {[
              { label: "Blocks", value: `${BLOCK_POLL_MS / 1000} s` },
              { label: "Metrics", value: `${METRIC_POLL_MS / 1000} s` },
              { label: "Source", value: BACKEND_HOST },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-4 border-b border-line py-2.5"
              >
                <dt className="text-ink-muted">{item.label}</dt>
                <dd className="text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
