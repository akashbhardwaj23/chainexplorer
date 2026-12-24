// import axios from "axios";
// import {useQuery} from "@tanstack/react-query"
// import type {EthBlocksType, SolBlocksType} from "@repo/common/type"

// const BACKEND_URL = "http://localhost:8080";

// export interface SolanaDataType {
//     value : {
//         circulating : string,
//         nonCirculating : string
//     }
// }

// export function useSolanaPrice() {
//   const{ error, data, isLoading } = useQuery({queryKey : ['sol-price'], queryFn : async() => {
//     const response = await axios.get(`${BACKEND_URL}/getSolValue`)
//     const data:SolanaDataType = response.data
//     return data
//   }, refetchInterval: 10000})

//   return {
//     isLoading,
//     error,
//     data
//   };
// }


// export function useSolanaBlocks(){
//     const {error, data, isLoading} = useQuery({queryKey : ['sol-blocks'], queryFn : async () => {
//         const response = await axios.get(`${BACKEND_URL}/getSolBlocks`)
        
//         const data : SolBlocksType[]  = response.data.blocks;

//         return data

//     }, refetchInterval : 2000})

//     return {
//         blocksData : data,
//         blocksLoading : isLoading
//     }
// }

// export interface EthereumDataType {
//   currency: string;
//   lastUpdatedAt: Date;
//   value: string;
// }


// export function useEthereumPrice(){
//     const {error, data, isLoading} = useQuery({queryKey : ['eth-price'], queryFn : async () => {
//         const response = await axios.get(`${BACKEND_URL}/getEthValue/ETH`);
//         const value:EthereumDataType = response.data.data;
//         const currentGasPrice = (response.data.currentGasPrice)/10**9;

//         return {
//             value,
//             currentGasPrice
//         }
//     } , refetchInterval : 10000})


//     console.log(data?.value.value)

//     return {
//         data,
//         isLoading,
//         error
//     }
// }



// export function useEthereumBlocks() {
//     const {error, isLoading, data} = useQuery({queryKey : ["eth-blocks"], queryFn : async () => {
//         const response = await axios.get(`${BACKEND_URL}/getEthBlocks`)
//         const data : EthBlocksType[] = response.data.blocks
//         return data;
//     }, refetchInterval: 2000})


//   return {
//     blockLoading : isLoading,
//     blocksData : data,
//   };
// }


// interface GETTOKENPRICE {
//   ETH_USD_PRICE : string,
//   SOL_USD_PRICE : string
// }

// export function useTokenPrices(){
//   const {} = useQuery({queryKey : ["token-prices"], queryFn : async() => {
//     const response = await axios.get(`${BACKEND_URL}/getPrices`);
//     const data : GETTOKENPRICE = response.data;

//     return {
//       data
//     }
//   }, refetchInterval : 40000})
// }



// ------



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
  type BlockRow,
  type EthereumMetrics,
  type RawEthBlock,
  type SolanaMetrics,
} from "../lib/chain";

const http = axios.create({
  baseURL: BACKEND_URL,
  headers: { Accept: "application/json" },
});

export interface FeedResult {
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

interface BlockResponse {
  blocks?: RawEthBlock[];
}

export function useEthereumBlocks(paused = false): FeedResult {
  const query = useQuery({
    queryKey: ["eth-blocks"],
    queryFn: async () => {
      const { data } = await http.get<BlockResponse>("/getEthBlocks", {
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

export function useSolanaBlocks(paused = false): FeedResult {
  const query = useQuery({
    queryKey: ["sol-blocks"],
    queryFn: async () => {
      const { data } = await http.get<BlockResponse>("/getSolBlocks", {
        timeout: BLOCK_TIMEOUT_MS,
      });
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
      // The combined endpoint is canonical; the per-currency one is the older
      // shape and is still deployed on some environments.
      try {
        const { data } = await http.get<PricesApiResponse>("/getPrices", {
          timeout: METRIC_TIMEOUT_MS,
        });
        const metrics = normalizePrices(data);
        if (metrics) return metrics;
      } catch {
        // fall through to the legacy endpoint
      }

      const { data } = await http.get<EthValueApiResponse>("/getEthValue/ETH", {
        timeout: METRIC_TIMEOUT_MS,
      });
      return normalizeEthValue(data);
    },
    refetchInterval: paused ? false : METRIC_POLL_MS,
  });

  return {
    metrics: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    observedAt: query.dataUpdatedAt || null,
  };
}

interface SolValueApiResponse {
  value?: { circulating?: string | number; nonCirculating?: string | number };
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
  });

  return {
    metrics: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    observedAt: query.dataUpdatedAt || null,
  };
}
