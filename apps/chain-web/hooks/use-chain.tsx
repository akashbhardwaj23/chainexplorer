"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import {
  BACKEND_URL,
  BLOCK_POLL_MS,
  BLOCK_TIMEOUT_MS,
  METRIC_POLL_MS,
  METRIC_TIMEOUT_MS,
  normalizeEthBlocks,
  normalizeEthValue,
  normalizePrices,
  normalizeSolBlocks,
  normalizeSolValue,
  RawSolanaBlock,
  type BlockRow,
  type EthereumMetrics,
  type RawEthereumBlock,
  type SolanaMetrics,
} from "../lib/chain";

const http = axios.create({
  baseURL: BACKEND_URL,
  headers: { Accept: "application/json" },
});

export interface FeedResultQuery {
  rows: BlockRow[];
  isLoading: boolean;
  isError: boolean;
  observedAt: number | null;
  refetch: () => void;
}

export interface MetricResult<T> {
  metrics: T | undefined;
  isLoading: boolean;
  isError: boolean;
  observedAt: number | null;
}

interface BlockResponseEthereum {
  blocks?: RawEthereumBlock[]
}

interface BlockResponseSolana {
  blocks?: RawSolanaBlock[]
}

interface SolValueApiResponse {
  value?: { circulating?: string | number; nonCirculating?: string | number };
}


export function useEthereumBlocks(paused = false): FeedResultQuery {
  const query = useQuery({
    queryKey: ["eth-blocks"],
    queryFn: async () => {
      const { data } = await http.get<BlockResponseEthereum>("/getEthBlocks", {
        timeout: BLOCK_TIMEOUT_MS,
      });
      return normalizeEthBlocks(data?.blocks ?? []);
    },
    refetchInterval: paused ? false : BLOCK_POLL_MS,
  });

  return {
    rows: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    observedAt: query.dataUpdatedAt || null,
    refetch: () => void query.refetch(),
  };
}

export function useSolanaBlocks(paused = false): FeedResultQuery {
  const query = useQuery({
    queryKey: ["sol-blocks"],
    queryFn: async () => {
      const { data } = await http.get<BlockResponseSolana>("/getSolBlocks", {
        timeout: BLOCK_TIMEOUT_MS,
      });
      console.log("sol block ", data)
      return normalizeSolBlocks(data?.blocks ?? []);
    },
    refetchInterval: paused ? false : BLOCK_POLL_MS,
  });

  return {
    rows: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    observedAt: query.dataUpdatedAt || null,
    refetch: () => void query.refetch(),
  };
}

interface PricesApiResponse {
  data?: { ETH_USD_PRICE?: { prices?: { value?: string | number }[] } };
  currentGasPrice?: string | number;
}

interface EthValueApiResponse {
  data?: { value?: string | number };
  currentGasPrice?: string | number;
}

export function useEthereumMetrics(paused = false): MetricResult<EthereumMetrics> {
  const query = useQuery({
    queryKey: ["eth-metrics"],
    queryFn: async () => {
      try {
        const { data } = await http.get<PricesApiResponse>("/getPrices", {
          timeout: METRIC_TIMEOUT_MS,
        });
        const metrics = normalizePrices(data);
        if (metrics) return metrics;
      } catch {
        console.error
      }

      const { data } = await http.get<EthValueApiResponse>("/getEthValue/ETH", {
        timeout: METRIC_TIMEOUT_MS,
      });
      return normalizeEthValue(data);
    },
    refetchInterval: paused ? false : METRIC_POLL_MS,
  })

  return {
    metrics: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    observedAt: query.dataUpdatedAt || null,
  };
}

export function useSolanaMetrics(paused = false): MetricResult<SolanaMetrics> {
  const query = useQuery({
    queryKey: ["sol-metrics"],
    queryFn: async () => {
      const { data } = await http.get<SolValueApiResponse>("/getSolValue", {
        timeout: METRIC_TIMEOUT_MS,
      });
      return normalizeSolValue(data);
    },
    refetchInterval: paused ? false : METRIC_POLL_MS,
  })


  return {
    metrics: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    observedAt: query.dataUpdatedAt || null,
  };
}
