export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8080";

export const BLOCK_POLL_MS = 2000;
export const METRIC_POLL_MS = 10000;

export const BLOCK_TIMEOUT_MS = 20000;
export const METRIC_TIMEOUT_MS = 12000;

export const LAMPORTS_PER_SOL = 1_000_000_000;
export const WEI_PER_GWEI = 1_000_000_000;

export const EXPLORER_ROW_LIMIT = 12;
export const PREVIEW_ROW_LIMIT = 8;

export type ChainId = "ethereum" | "solana";

export interface ChainMeta {
  id: ChainId;
  name: string;
  endpoint: string;
  identifierLabel: string;
  apiPath: string;
}

export const CHAIN_META: Record<ChainId, ChainMeta> = {
  ethereum: {
    id: "ethereum",
    name: "Ethereum",
    endpoint: "/getEthBlocks",
    identifierLabel: "Block number",
    apiPath: "GET /getEthBlocks",
  },
  solana: {
    id: "solana",
    name: "Solana",
    endpoint: "/getSolBlocks",
    identifierLabel: "Parent slot",
    apiPath: "GET /getSolBlocks",
  },
};

export interface BlockRow {
  id: string;
  chain: ChainId;
  hash: string;
  identifier: number;
  transactions: number;
  blockTime: number | null;
}

export interface RawEthBlock {
  value?: {
    hash?: string;
    number?: string | number;
    parentSlot?: string | number;
    transactions?: unknown[];
  };
  blockTime?: string | number;
}

export type RawSolBlock = RawEthBlock;

/**
 * Block times arrive as epoch milliseconds, but some upstream responses hand
 * back seconds. Anything below this threshold is treated as seconds.
 */
const SECONDS_TIMESTAMP_THRESHOLD = 1e12;

export function toMillis(value?: string | number | null): number | null {
  if (value === null || value === undefined || value === "") return null;
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return numeric < SECONDS_TIMESTAMP_THRESHOLD ? numeric * 1000 : numeric;
}

/**
 * JSON-RPC style quantities: hex strings ("0x19763cc"), decimal strings and
 * plain numbers all appear across the endpoints, so parse all three.
 */
export function parseQuantity(value?: string | number | null): number {
  if (value === null || value === undefined || value === "") return Number.NaN;
  if (typeof value === "number") return value;
  const trimmed = value.trim();
  if (trimmed.startsWith("0x") || trimmed.startsWith("0X")) {
    return Number.parseInt(trimmed.slice(2), 16);
  }
  return Number(trimmed);
}

/**
 * The feed can return the same block twice (the source appends overlapping
 * observations). Keep the most recent observation of each hash and order the
 * rows newest-first so React keys stay unique and ages increase down the list.
 */
function dedupeAndOrder(rows: BlockRow[]): BlockRow[] {
  const byHash = new Map<string, BlockRow>();

  for (const row of rows) {
    const existing = byHash.get(row.id);
    if (!existing || (row.blockTime ?? 0) > (existing.blockTime ?? 0)) {
      byHash.set(row.id, row);
    }
  }

  return [...byHash.values()].sort(
    (a, b) => (b.blockTime ?? 0) - (a.blockTime ?? 0),
  );
}

export function normalizeEthBlocks(blocks: RawEthBlock[] = []): BlockRow[] {
  const rows = blocks.flatMap((block) => {
    const hash = block.value?.hash;
    if (!hash) return [];
    return [
      {
        id: hash,
        chain: "ethereum" as const,
        hash,
        identifier: parseQuantity(block.value?.number),
        transactions: block.value?.transactions?.length ?? 0,
        blockTime: toMillis(block.blockTime),
      },
    ];
  });

  return dedupeAndOrder(rows);
}

export function normalizeSolBlocks(blocks: RawSolBlock[] = []): BlockRow[] {
  const rows = blocks.flatMap((block) => {
    const hash = block.value?.hash;
    if (!hash) return [];
    return [
      {
        id: hash,
        chain: "solana" as const,
        hash,
        identifier: parseQuantity(block.value?.parentSlot),
        transactions: block.value?.transactions?.length ?? 0,
        blockTime: toMillis(block.blockTime),
      },
    ];
  });

  return dedupeAndOrder(rows);
}

export interface EthereumMetrics {
  priceUsd: number;
  gasGwei: number;
}

export interface SolanaMetrics {
  circulatingSol: number;
  nonCirculatingSol: number;
}

function gasToGwei(value?: string | number | null): number {
  const wei = parseQuantity(value);
  return wei / WEI_PER_GWEI;
}

interface PricesResponse {
  data?: {
    ETH_USD_PRICE?: { prices?: { value?: string | number }[] };
  };
  currentGasPrice?: string | number;
}

interface EthValueResponse {
  data?: { value?: string | number };
  currentGasPrice?: string | number;
}

/** Current backend: one call for both values, with the gas price as a quantity. */
export function normalizePrices(payload?: PricesResponse): EthereumMetrics | undefined {
  const price = Number(payload?.data?.ETH_USD_PRICE?.prices?.[0]?.value);
  const gasGwei = gasToGwei(payload?.currentGasPrice);
  if (!Number.isFinite(price) || !Number.isFinite(gasGwei)) return undefined;
  return { priceUsd: price, gasGwei };
}

/** Legacy single-value shape kept as a fallback. */
export function normalizeEthValue(payload?: EthValueResponse): EthereumMetrics | undefined {
  const price = Number(payload?.data?.value);
  const gasGwei = gasToGwei(payload?.currentGasPrice);
  if (!Number.isFinite(price) || !Number.isFinite(gasGwei)) return undefined;
  return { priceUsd: price, gasGwei };
}

interface SolValueResponse {
  value?: { circulating?: string | number; nonCirculating?: string | number };
}

export function normalizeSolValue(payload?: SolValueResponse): SolanaMetrics | undefined {
  const circulating = parseQuantity(payload?.value?.circulating);
  const nonCirculating = parseQuantity(payload?.value?.nonCirculating);
  if (!Number.isFinite(circulating) || !Number.isFinite(nonCirculating)) {
    return undefined;
  }
  return {
    circulatingSol: circulating / LAMPORTS_PER_SOL,
    nonCirculatingSol: nonCirculating / LAMPORTS_PER_SOL,
  };
}

/** Host shown in the polling panel, without protocol. */
export const BACKEND_HOST = BACKEND_URL.replace(/^https?:\/\//, "");
