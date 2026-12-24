"use client";

import { IconRefresh } from "@tabler/icons-react";

import { Button } from "@repo/ui/components/button";
import { Skeleton } from "@repo/ui/components/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table";
import { CHAIN_META, type BlockRow, type ChainId } from "@/lib/chain";
import { formatAge, formatInteger, truncateHash } from "@/lib/format";
import { cn } from "@/lib/utils";

interface BlockTableProps {
  chain: ChainId;
  rows: BlockRow[];
  selectedId: string | null;
  onSelect: (row: BlockRow) => void;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  now: number;
  skeletonRows?: number;
  rowCapacity?: number;
  className?: string;
}

export function BlockTable({
  chain,
  rows,
  selectedId,
  onSelect,
  isLoading,
  isError,
  onRetry,
  now,
  skeletonRows = 10,
  rowCapacity = 0,
  className,
}: BlockTableProps) {
  const identifierLabel = CHAIN_META[chain].identifierLabel;
  const isEmpty = !isLoading && rows.length === 0;
  const emptyRowHeight = isEmpty ? 4 : 0;
  const fillerRows = isLoading
    ? 0
    : Math.max(0, rowCapacity - rows.length - emptyRowHeight);

  return (
    <div className={cn("min-w-0 overflow-hidden", className)}>
      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="h-10 border-line bg-surface hover:bg-surface">
            <TableHead className="h-10 w-[134px] px-3 text-[11.5px] font-normal text-dim lg:w-[160px] lg:px-4">
              {identifierLabel}
            </TableHead>
            <TableHead className="h-10 px-3 text-[11.5px] font-normal text-dim lg:px-4">
              Hash
            </TableHead>
            <TableHead className="hidden h-10 w-[72px] px-3 text-right text-[11.5px] font-normal text-dim sm:table-cell lg:w-[84px] lg:px-4">
              Txns
            </TableHead>
            <TableHead className="h-10 w-[78px] px-3 text-right text-[11.5px] font-normal text-dim lg:w-[92px] lg:px-4">
              Age
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading &&
            Array.from({ length: skeletonRows }, (_, index) => (
              <TableRow key={`skeleton-${index}`} className="h-9 border-line hover:bg-transparent">
                <TableCell className="h-9 px-3 lg:px-4">
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell className="h-10 px-3 lg:px-4">
                  <Skeleton className="h-4 w-full max-w-[260px]" />
                </TableCell>
                <TableCell className="hidden h-10 px-3 sm:table-cell lg:px-4">
                  <Skeleton className="ml-auto h-4 w-8" />
                </TableCell>
                <TableCell className="h-10 px-3 lg:px-4">
                  <Skeleton className="ml-auto h-4 w-8" />
                </TableCell>
              </TableRow>
            ))}

          {isEmpty && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={4} className="h-[144px] p-0">
                <div className="flex h-full flex-col items-center justify-center gap-3">
                  <p className="text-[12.5px] text-dim">
                    {isError ? "Blocks unavailable" : "No blocks received"}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onRetry}
                    className="h-8 gap-1.5 rounded-[2px] border-line-strong px-2.5 text-[11.5px] font-normal text-ink-muted hover:border-ink hover:text-ink"
                  >
                    <IconRefresh size={13} stroke={1.75} aria-hidden="true" />
                    Retry
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )}

          {rows.map((row) => {
            const isSelected = row.id === selectedId;

            return (
              <TableRow
                key={row.id}
                tabIndex={0}
                aria-selected={isSelected}
                onClick={() => onSelect(row)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(row);
                  }
                }}
                className={cn(
                  "h-10 cursor-pointer border-line text-[12.5px] hover:bg-surface focus-visible:bg-surface focus-visible:outline-none",
                  isSelected &&
                    "bg-selected hover:bg-selected [&>td]:border-y [&>td]:border-ink [&>td:first-child]:border-l [&>td:last-child]:border-r",
                )}
              >
                <TableCell
                  className={cn(
                    "num h-10 px-3 text-ink lg:px-4",
                    isSelected && "font-medium",
                  )}
                >
                  {formatInteger(row.identifier)}
                </TableCell>
                <TableCell
                  className={cn(
                    "num h-10 max-w-0 truncate px-3 text-[12px] lg:px-4",
                    isSelected ? "text-ink" : "text-ink-muted",
                  )}
                  title={row.hash}
                >
                  {truncateHash(row.hash, 10, 8)}
                </TableCell>
                <TableCell className="num hidden h-10 px-3 text-right text-ink sm:table-cell lg:px-4">
                  {formatInteger(row.transactions)}
                </TableCell>
                <TableCell className="num h-10 px-3 text-right text-dim lg:px-4">
                  {formatAge(row.blockTime, now)}
                </TableCell>
              </TableRow>
            );
          })}

          {Array.from({ length: fillerRows }, (_, index) => (
            <TableRow
              key={`filler-${index}`}
              aria-hidden="true"
              className="hidden h-10 border-line hover:bg-transparent lg:table-row"
            >
              <TableCell colSpan={4} className="h-10 p-0" />
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
