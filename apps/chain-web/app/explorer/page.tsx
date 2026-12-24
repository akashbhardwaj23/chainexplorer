import type { Metadata } from "next";

import { ExplorerChainView } from "@/components/explorer/explorerview";

export const metadata: Metadata = {
  title: "Explorer — ChainReceipts",
  description:
    "Recent Solana slots and Ethereum blocks with their transactions and block times.",
};

export default function ExplorerPage() {
  return (
    <main className="mx-auto w-full max-w-[1392px] px-4 py-5 sm:px-6">
      <ExplorerChainView />
    </main>
  );
}
